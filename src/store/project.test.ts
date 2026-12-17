import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest"
import { useProjectStore } from "./project"
import { sampleProject, ME_ID, THEM_ID } from "./sample"

const store = () => useProjectStore.getState()
const temporal = () => useProjectStore.temporal.getState()

beforeAll(() => {
  vi.useFakeTimers()
})

beforeEach(() => {
  // Close the 400ms undo grouping window left open by the previous test.
  vi.advanceTimersByTime(500)
  store().loadProject(sampleProject())
})

describe("project store", () => {
  it("adds after the given message and inherits a later time", () => {
    const id = store().addMessage({ senderId: ME_ID, text: "x" }, "m2")
    const msgs = store().project.messages
    expect(msgs[2].id).toBe(id)
    expect(msgs[2].time).toBe("09:42")
  })

  it("swaps sender and leaves date separators alone", () => {
    store().swapSender("m2")
    store().swapSender("m1")
    const [date, m2] = store().project.messages
    expect(m2.senderId).toBe(ME_ID)
    expect(date.senderId).toBe(THEM_ID)
  })

  it("clears replies that pointed at a removed message", () => {
    store().removeMessage("m3")
    expect(store().project.messages.find((m) => m.id === "m5")?.replyToId).toBe("")
  })

  it("moves messages within bounds", () => {
    store().moveMessage("m6", 0)
    expect(store().project.messages[0].id).toBe("m6")
    store().moveMessage("m6", 99)
    expect(store().project.messages.at(-1)?.id).toBe("m6")
  })

  it("undoes and redoes, and loadProject clears history", async () => {
    store().setTitle("Changed")
    expect(temporal().pastStates.length).toBe(1)
    temporal().undo()
    expect(store().project.title).toBe("Sample chat")
    temporal().redo()
    expect(store().project.title).toBe("Changed")
    store().loadProject(sampleProject())
    expect(temporal().pastStates.length).toBe(0)
  })
})
