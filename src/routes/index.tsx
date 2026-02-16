import {
  createFileRoute,
  redirect,
  useLocation,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import * as React from "react";
import { z } from 'zod';

const searchParamsSchema = z.object({
  someParam: z.optional(z.boolean()),
});


export const Route = createFileRoute("/")({
  component: HomeComponent,
  validateSearch: searchParamsSchema,
  beforeLoad: ({search}) => {
    if (search.someParam == null) {
      throw redirect({
        to: '.',
        search: currentSearch => ({...currentSearch, someParam: true})
      })
    }
  }
});

function HomeComponent() {
  return (
    <p>View transitions does not work on this route</p>
  )
}
