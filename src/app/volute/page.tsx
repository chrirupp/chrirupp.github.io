import type { Metadata } from 'next';
import Image from 'next/image';
import volute from '@/content/volute.json';

export const metadata: Metadata = {
  title: 'Volute — ERC Starting Grant | Christian Rupprecht',
  description:
    'Volute (Visual Omniversal Learning from Universal Teachers), ERC Starting Grant 101222037 at the University of Oxford.',
};

interface Link {
  text: string;
  url: string;
}

interface Publication {
  title: string;
  authors: string;
  venue: string;
  links: Link[];
}

interface Release {
  name: string;
  kind: string;
  url: string;
  licence: string;
  description: string;
  intendedUse: string;
  limitations: string;
}

interface TeamMember {
  name: string;
  role: string;
  website: string | null;
}

interface VoluteData {
  title: string;
  subtitle: string;
  grant: string;
  period: string;
  host: string;
  /** Written obfuscated in the JSON ("name [at] domain") so no plain address reaches the built HTML. */
  contact: string;
  summary: string[];
  team: TeamMember[];
  publications: Publication[];
  releases: Release[];
  dmpUrl: string | null;
}

const data = volute as VoluteData;

const linkClass = 'text-blue-600 hover:text-blue-800';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function ReleaseCard({ release }: { release: Release }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-medium">
          <ExternalLink href={release.url}>{release.name}</ExternalLink>
        </h3>
        <span className="text-xs font-medium text-gray-600 bg-gray-100 rounded px-2 py-1 shrink-0">
          {release.kind}
        </span>
      </div>
      <p className="text-gray-700 mt-2">{release.description}</p>
      <dl className="mt-3 space-y-2 text-sm">
        <div>
          <dt className="font-semibold text-gray-800 inline">Licence: </dt>
          <dd className="text-gray-600 inline">{release.licence}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-800 inline">Intended use: </dt>
          <dd className="text-gray-600 inline">{release.intendedUse}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-800 inline">Limitations: </dt>
          <dd className="text-gray-600 inline">{release.limitations}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function Volute() {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{data.title}</h1>
          <p className="text-xl text-gray-700 mt-1">{data.subtitle}</p>
          <p className="text-gray-500 mt-2">
            {data.grant} · {data.period} · {data.host}
          </p>
        </div>
        <Image
          src="/images/volute/eu-erc-logo.png"
          alt="Funded by the European Union — European Research Council"
          width={360}
          height={155}
          priority
        />
      </header>

      <p className="text-gray-800 bg-blue-50 border-l-4 border-blue-700 px-4 py-3">
        Funded by the European Union (ERC, Volute, 101222037). Views and opinions expressed are however
        those of the author(s) only and do not necessarily reflect those of the European Union or the
        European Research Council. Neither the European Union nor the granting authority can be held
        responsible for them.
      </p>

      <section>
        <h2 className="text-2xl font-semibold mb-4">About the project</h2>
        <div className="space-y-4 text-gray-700 max-w-4xl">
          {data.summary.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Team</h2>
        <ul className="space-y-1 text-gray-700">
          {data.team.map(member => (
            <li key={member.name}>
              {member.website ? (
                <ExternalLink href={member.website}>{member.name}</ExternalLink>
              ) : (
                member.name
              )}
              <span className="text-gray-500"> — {member.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Publications</h2>
        <ul className="space-y-4">
          {data.publications.map(pub => (
            <li key={pub.title}>
              <p className="font-medium text-gray-900">{pub.title}</p>
              <p className="text-gray-600">{pub.authors}</p>
              <p className="text-gray-500 text-sm">
                {pub.venue}
                {pub.links.map(link => (
                  <span key={link.url}>
                    {' · '}
                    <ExternalLink href={link.url}>{link.text}</ExternalLink>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Data, models and code</h2>
        <p className="text-gray-700 mb-4 max-w-4xl">
          Datasets, models and code behind the project&apos;s publications are released openly. Each
          release lists its licence, what it is intended for, and its known limitations. All outputs are
          produced by machine-learning systems for research purposes.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {data.releases.map(release => (
            <ReleaseCard key={release.name} release={release} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Data management</h2>
        <div className="space-y-4 text-gray-700 max-w-4xl">
          <p>
            {data.dmpUrl ? (
              <>
                The project&apos;s{' '}
                <ExternalLink href={data.dmpUrl}>Data Management Plan</ExternalLink> describes how
                research data is stored, shared and preserved.
              </>
            ) : (
              <>The project&apos;s Data Management Plan will be published here.</>
            )}
          </p>
          <p>
            Volute uses standard, publicly available computer-vision benchmark datasets, some of which
            depict people. Each dataset is assessed for data protection, licence terms and copyright
            before use, with the University of Oxford&apos;s Research Integrity team. Third-party
            datasets are never redistributed, and released synthetic datasets contain no images or
            identifiers taken from them.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Report a concern or request removal</h2>
        <div className="space-y-4 text-gray-700 max-w-4xl">
          <p>
            If you believe an image of you appears in data used by this project, if you have concerns
            about a release, or if you find a shortcoming, error or bias in our results, please email{' '}
            <span className="font-medium whitespace-nowrap">{data.contact}</span>. We will look into every report, act on removal requests, and pass them on to the owners of
            the original dataset where it comes from a third party.
          </p>
          <p>
            The University of Oxford is the data controller for personal data processed in this project.
          </p>
        </div>
      </section>
    </div>
  );
}
