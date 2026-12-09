import { lazy } from "react";
import { event } from "./01/info";

export const editions = [
  {
    ...event,
    Page: lazy(() => import("./01/Event")),
    Outline: lazy(() => import("./01/Outline")),
    Slides: lazy(() => import("./01/Presentation")),
  },
];
