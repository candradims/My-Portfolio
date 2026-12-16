import {
  siDbeaver,
  siDocker,
  siGit,
  siGoogle,
  siJira,
  siMongodb,
  siPostman,
} from 'simple-icons';
import { Code, FileText } from '@phosphor-icons/react';

const SIMPLE_ICON_MAP = {
  docker: siDocker,
  postman: siPostman,
  jira: siJira,
  git: siGit,
  google: siGoogle,
  dbeaver: siDbeaver,
  mongodb: siMongodb,
};

export function ToolIcon({ iconKey, label }) {
  const icon = SIMPLE_ICON_MAP[iconKey];

  if (icon) {
    return (
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 fill-current"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  if (iconKey === 'vscode') {
    return <Code size={20} weight="regular" aria-hidden="true" className="shrink-0" />;
  }

  return <FileText size={20} weight="regular" aria-hidden="true" className="shrink-0" />;
}
