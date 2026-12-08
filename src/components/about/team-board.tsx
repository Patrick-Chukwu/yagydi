import { MapPin, UserRound } from "lucide-react";
import Image from "next/image";
import { BioToggle } from "@/components/about/bio-toggle";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icon";
import {
  collaborators,
  membersOf,
  teamGroups,
  teamNotice,
  type TeamGroupId,
  type TeamMember,
} from "@/content/team";
import { cn, focusRing } from "@/lib/utils";

const honorifics = new Set(["prof", "prof.", "dr", "dr.", "mr", "mr.", "mrs", "mrs.", "ms", "ms."]);

function initialsOf(name: string) {
  const words = name
    .split(",")[0]
    .split(/\s+/)
    .filter((word) => word && !honorifics.has(word.toLowerCase()));
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

function roleLabel(person: TeamMember) {
  return person.location ? `${person.role}, ${person.location}` : person.role;
}

/** Grid columns per group: 1 on mobile, 2 on tablet, 3–4 on desktop. */
const gridColumns: Record<TeamGroupId, string> = {
  leadership: "sm:grid-cols-2 lg:grid-cols-4",
  coordinators: "sm:grid-cols-2 lg:grid-cols-3",
  advisory: "sm:grid-cols-2 lg:grid-cols-3",
};

const cardSurface =
  "rounded-3xl border border-lavender-100 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(59,42,71,0.10)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Portrait({
  person,
  sizes,
  className,
}: {
  person: TeamMember;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-[4/3] w-full overflow-hidden bg-lavender-40 sm:aspect-square", className)}>
      {person.image ? (
        <Image
          src={person.image}
          alt={`Photo of ${person.name}, ${roleLabel(person)}`}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <div
            role="img"
            aria-label={
              person.nameToBeConfirmed
                ? `Photo coming soon: ${roleLabel(person)}`
                : `Photo coming soon: ${person.name}`
            }
            className="flex aspect-square w-2/5 max-w-36 items-center justify-center rounded-full bg-wisteria-100 text-3xl font-extrabold tracking-wide text-white sm:text-4xl"
          >
            {person.nameToBeConfirmed ? (
              <UserRound aria-hidden="true" className="size-1/2" />
            ) : (
              <span aria-hidden="true">{initialsOf(person.name)}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PersonDetails({ person, featured = false }: { person: TeamMember; featured?: boolean }) {
  return (
    <>
      <h4
        className={cn(
          "text-wisteria-900",
          featured ? "text-2xl sm:text-3xl" : "text-xl",
          person.nameToBeConfirmed && "italic text-neutral-80",
        )}
      >
        {person.name}
      </h4>
      <p className={cn("mt-1 text-neutral-80", featured ? "text-lg" : "text-base")}>{person.role}</p>
      {person.location ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-wisteria-700">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {person.location}
        </p>
      ) : null}
      {person.bio ? <BioToggle bio={person.bio} name={person.name} /> : null}
      {person.linkedin ? (
        <a
          href={person.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-md pt-4 text-sm font-bold text-wisteria-700 hover:text-wisteria-900",
            focusRing,
          )}
        >
          <SocialIcon name="LinkedIn" className="size-4 shrink-0" />
          LinkedIn
          <span className="sr-only">profile of {person.name} (opens in a new tab)</span>
        </a>
      ) : null}
    </>
  );
}

function PersonCard({ person }: { person: TeamMember }) {
  return (
    <article className={cn("flex h-full min-w-0 flex-col overflow-hidden", cardSurface)}>
      <Portrait person={person} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-5">
        <PersonDetails person={person} />
      </div>
    </article>
  );
}

function FeaturedCard({ person }: { person: TeamMember }) {
  return (
    <article
      className={cn(
        cardSurface,
        "grid min-w-0 overflow-hidden border-wisteria-40 bg-wisteria-20 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
      )}
    >
      <Portrait person={person} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw" />
      <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="eyebrow text-wisteria-700">Founder</p>
        <div className="mt-2 flex flex-col">
          <PersonDetails person={person} featured />
        </div>
      </div>
    </article>
  );
}

export function TeamBoard() {
  return (
    <Section id="team" background="white" labelledBy="team-heading">
      <Container>
        <SectionHeading id="team-heading" title="Our team" intro={teamNotice} />

        {teamGroups.map((group) => {
          const members = membersOf(group.id);
          if (members.length === 0) return null;
          const featured = members.filter((member) => member.featured);
          const rest = members.filter((member) => !member.featured);
          const headingId = `team-${group.id}-heading`;

          return (
            <section key={group.id} aria-labelledby={headingId} className="mt-12 first-of-type:mt-10">
              <h3 id={headingId} className="text-2xl text-wisteria-900">
                {group.title}
              </h3>
              {group.intro ? (
                <p className="mt-2 max-w-3xl text-base text-neutral-80">{group.intro}</p>
              ) : null}
              {featured.map((person) => (
                <div key={person.id} className="mt-5">
                  <FeaturedCard person={person} />
                </div>
              ))}
              {rest.length > 0 ? (
                <ul className={cn("mt-5 grid gap-5", gridColumns[group.id])}>
                  {rest.map((person) => (
                    <li key={person.id} className="min-w-0">
                      <PersonCard person={person} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}

        {collaborators.length > 0 ? (
          <section aria-labelledby="team-collaborators-heading" className="mt-12">
            <h3 id="team-collaborators-heading" className="text-2xl text-wisteria-900">
              Collaborators
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {collaborators.map((collaborator) => {
                const logo = (
                  <Image
                    src={collaborator.logo}
                    alt={`${collaborator.name} logo`}
                    width={320}
                    height={160}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="h-28 w-full object-contain p-4"
                  />
                );
                return (
                  <li
                    key={collaborator.name}
                    className="overflow-hidden rounded-2xl border border-lavender-100 bg-white"
                  >
                    {collaborator.href ? (
                      <a
                        href={collaborator.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("block rounded-2xl", focusRing)}
                      >
                        {logo}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      logo
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </Container>
    </Section>
  );
}
