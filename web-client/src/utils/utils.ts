import { createCn } from "cn/config";

/**
 * Class merger aware of the HelpdeskX typography scale (see globals.css).
 * Without this, `text-body-sm` is mistaken for a text *color* and wipes out
 * real color classes like `text-primary-foreground`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "headline-xl",
            "headline-lg",
            "headline-md",
            "headline-sm",
            "body-lg",
            "body-md",
            "body-sm",
            "label-md",
            "label-sm",
            "code",
          ],
        },
      ],
    },
  },
});
