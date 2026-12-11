import Image from "next/image";
import { Carousel } from "@/components/Carousel";
import { Icon } from "@/components/Icon";
import { apps } from "@/lib/work";

/** Published mobile apps: each screenshot in a phone frame, linking to its store listing. */
export function MobileApps() {
  return (
    <Carousel label="Published mobile apps, scroll sideways" narrow>
      {apps.map((a) => (
        <li key={a.title}>
          <a href={a.href} target="_blank" rel="noopener noreferrer" className="app-card">
            <span className="app-stage">
              <Image src={a.image} alt={`${a.title} app screenshot`} width={a.w} height={a.h} sizes="220px" />
            </span>
            <span className="app-body">
              <span>
                <b>{a.title}</b>
                <small>{a.note}</small>
              </span>
              <span className="app-platforms">{a.platforms}</span>
            </span>
            <span className="sr-only">Opens the store listing in a new tab</span>
            <Icon name="arrow-up-right" size={16} className="app-go" />
          </a>
        </li>
      ))}
    </Carousel>
  );
}
