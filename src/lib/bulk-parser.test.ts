import { describe, expect, it } from "vitest"
import { applyScript, parseScript, serializeScript } from "./bulk-parser"
import { sampleProject, ME_ID, THEM_ID } from "@/store/sample"

describe("parseScript", () => {
  it("parses speakers, dates, times and tokens", () => {
    const { items, errors } = parseScript(
      ["-- Today --", "them: Hi there @9:05", "me: [voice 0:07] @09:06", "me: [photo] Look", "them: [sticker 😂]"].join("\n"),
    )
    expect(errors).toEqual([])
    expect(items.map((i) => i.kind)).toEqual(["date", "text", "voice", "image", "sticker"])
    expect(items[1]).toMatchObject({ side: "them", text: "Hi there", time: "09:05" })
    expect(items[2]).toMatchObject({ side: "me", durationSec: 7, time: "09:06" })
    expect(items[3]).toMatchObject({ text: "Look" })
    expect(items[4]).toMatchObject({ text: "😂" })
  })

  it("joins continuation lines into the previous text message", () => {
    const { items } = parseScript("me: first line\nsecond line")
    expect(items).toHaveLength(1)
    expect(items[0].text).toBe("first line\nsecond line")
  })

  it("reports lines it cannot read", () => {
    const { errors } = parseScript("hello\nme: ok @25:99\nthem:")
    expect(errors.map((e) => e.line)).toEqual([1, 2, 3])
  })
})

describe("serializeScript + applyScript", () => {
  it("round-trips the sample chat and keeps reactions and replies", () => {
    const project = sampleProject()
    const script = serializeScript(project.messages, ME_ID)
    const { items, errors } = parseScript(script)
    expect(errors).toEqual([])
    let n = 0
    const next = applyScript(items, project.messages, { me: ME_ID, them: THEM_ID }, () => `new-${n++}`, "09:41")
    expect(next).toEqual(project.messages)
  })

  it("gives new lines fresh ids and inherits the previous time", () => {
    let n = 0
    const next = applyScript(parseScript("them: a @10:00\nme: b").items, [], { me: ME_ID, them: THEM_ID }, () => `id${n++}`, "09:00")
    expect(next.map((m) => [m.id, m.senderId, m.time])).toEqual([
      ["id0", THEM_ID, "10:00"],
      ["id1", ME_ID, "10:00"],
    ])
  })
})
