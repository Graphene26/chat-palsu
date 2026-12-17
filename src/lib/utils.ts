import { createCn } from "cn/config"

/**
 * Class merger that knows the DESIGN.md type and shadow scale, so `text-control`
 * is treated as a font size (not a color) and `shadow-toolbar` as a shadow.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "micro",
            "caption",
            "control",
            "body",
            "title",
            "modal-title",
            "display",
            "h2",
            "h3",
            "lead",
          ],
        },
      ],
      shadow: [{ shadow: ["xs", "sm", "popover", "toolbar", "modal"] }],
    },
  },
})
