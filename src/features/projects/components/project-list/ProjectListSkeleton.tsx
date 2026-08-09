import { ContentSkeleton } from "@shared/components";

export const ProjectListSkeleton = ({ count = 3 }: { count?: number }) => (
  <ContentSkeleton count={count} height={150} kind="card" />
);
