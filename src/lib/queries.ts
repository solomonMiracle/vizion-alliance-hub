import { queryOptions } from "@tanstack/react-query";
import {
  getResearch,
  getPublicOrganisation,
  getAdminData,
  getArticles,
  getPublications,
  getArticle,
  getAffiliatedMembers,
} from "./alliance.functions";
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
export const articlesQuery = () =>
  queryOptions({ queryKey: ["articles"], queryFn: () => getArticles(), staleTime: 30000 });
export const affiliatedMembersQuery = () =>
  queryOptions({
    queryKey: ["affiliated-members"],
    queryFn: () => getAffiliatedMembers(),
    staleTime: 30000,
  });
export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["articles", slug],
    queryFn: () => getArticle({ data: { slug } }),
    staleTime: 30000,
  });

export const publicationsQuery = () =>
  queryOptions({
    queryKey: ["publications"],
    queryFn: () => getPublications(),
    staleTime: 30000,
    retry: false,
  });
