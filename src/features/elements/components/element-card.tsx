import { Link } from "react-router-dom";
import type { ElementItem } from "../elements.types";
import { typeLabel } from "../lib/format";
import { DownloadArrowIcon, EyeIcon } from "./element-icons";
import { ElementPreview } from "./element-preview";
import { ElementStat } from "./element-stat";

export function ElementCard({ item }: { item: ElementItem }) {
  return (
    <li>
      <Link
        to={`/elements/${item.slug}`}
        className="group block rounded-2xl border border-border-subtle p-0 transition-colors hover:border-action-primary/40"
      >
        <div className="h-96 overflow-hidden rounded-lg bg-gray-50">
          <ElementPreview
            html={item.htmlCode}
            css={item.cssCode}
            background="#ffffff"
            dark
            interactive={false}
            title={item.title}
          />
        </div>

        <div className="mt-1 px-1 flex justify-between items-center">
          <h3 className="text-sm text-text-primary">{item.title}</h3>

          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <ElementStat
                icon={<EyeIcon />}
                value={item.viewCount}
                label="views"
              />
              <ElementStat
                icon={<DownloadArrowIcon />}
                value={item.downloadCount}
                label="downloads"
              />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
