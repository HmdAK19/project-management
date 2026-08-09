import { NAMESPACES } from "@app/i18n";
import { translate } from "@shared/utils";

export const boardMessage = (key: string) =>
  translate(NAMESPACES.board, `notifications.${key}`);
