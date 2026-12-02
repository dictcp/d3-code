import { T } from "gt-react";
import { cn } from "~/lib/utils";

import { CommandBlock } from "./CommandBlock";

/**
 * Show setup instructions for the computer that will run the command.
 */
export function InstallT3Commands({
  command,
  className,
}: {
  readonly command: string;
  readonly className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs text-muted-foreground">
        <T>Install D3 Code and add the d3 command from Settings → About.</T>
      </p>
      <CommandBlock command={command} />
    </div>
  );
}
