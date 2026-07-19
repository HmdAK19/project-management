export const memberKeys = { all: ["members"] as const, list: (projectId: string) => ["members", projectId] as const, users: ["users"] as const };
