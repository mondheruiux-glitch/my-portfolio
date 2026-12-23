import type { CSSProperties, ReactNode } from "react";
import { cover, type Project } from "@/lib/projects";

/** The 3D book. Size it with the --w CSS variable; open it with --open (0 to 1). */
export function Book({ project, page, eager }: { project: Project; page?: ReactNode; eager?: boolean }) {
  return (
    <span className="b3d" style={{ "--sp": project.spine, "--end": project.endpaper } as CSSProperties}>
      <span className="face back" />
      <span className="face spine" />
      <span className="face edge" />
      <span className="face top" />
      <span className="face bot" />
      <span className="face page">{page}</span>
      <span className="face front">
        <span className="cv">
          <img src={cover(project.id)} alt="" width={720} height={955} draggable={false} loading={eager ? "eager" : "lazy"} />
        </span>
        <span className="inside" />
      </span>
    </span>
  );
}
