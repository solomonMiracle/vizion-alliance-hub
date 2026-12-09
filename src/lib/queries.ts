import { queryOptions } from "@tanstack/react-query";
import { getResearch, getPublicOrganisation, getAdminData } from "./alliance.functions";
export const researchQuery = () =>
  queryOptions({ queryKey: ["research"], queryFn: () => getResearch(), staleTime: 30000 });
export const organisationQuery = () =>
  queryOptions({
    queryKey: ["organisation"],
    queryFn: () => getPublicOrganisation(),
    staleTime: 30000,
  });
export const adminQuery = () =>
  queryOptions({
    queryKey: ["administration"],
    queryFn: () => getAdminData(),
    retry: false,
    staleTime: 0,
  });
