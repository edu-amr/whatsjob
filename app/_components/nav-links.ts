import {
  CaseRoundIcon,
  ChatRoundDotsIcon,
  LetterIcon,
  QuestionCircleIcon,
  WidgetAddIcon,
} from "@solar-icons/react/bold-duotone";

import { FEEDBACK_URL, POST_JOB_URL } from "@/lib/site";

export const NAV_LINKS = [
  { href: "/vagas", label: "Vagas", icon: CaseRoundIcon, external: false },
  { href: "/#como-funciona", label: "Como funciona", icon: ChatRoundDotsIcon, external: false },
  { href: "/#perguntas", label: "Perguntas", icon: QuestionCircleIcon, external: false },
  { href: POST_JOB_URL, label: "Postar uma vaga", icon: WidgetAddIcon, external: true },
  { href: FEEDBACK_URL, label: "Feedback", icon: LetterIcon, external: true },
];
