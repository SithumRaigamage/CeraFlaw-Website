import { Icon } from '../components/Icons'
import { links } from '../theme/tokens'

const api = [
  ['POST', '/api/inspect/image', 'Photo spot-check with verdict and boxes'],
  ['POST', '/api/detection/start', 'Start a batch on a camera or video'],
  ['GET', '/api/detection/stream', 'Live annotated MJPEG stream'],
  ['GET', '/api/analytics/summary', 'Pass rate and defect distribution'],
  ['GET', '/api/history/export', 'Production history as CSV'],
]

export function Developers() {
  return (
    <section id="developers" className="bg-kiln py-24 text-white lg:py-32" aria-labelledby="dev-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 id="dev-title" className="display-mid text-3xl sm:text-5xl">
            Open source, and running in two commands
          </h2>
          <p className="measure mt-5 text-lg leading-relaxed text-mist">
            The Python backend and the Flutter app are on GitHub. The demo starts the inspector on a sample conveyor video, so you can try it without a
            camera.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-kiln hover:bg-scan">
              <Icon name="github" className="h-5 w-5" /> SithumRaigamage/CeraFlaw
            </a>
            <a href={links.docs} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-medium ring-1 ring-white/25 hover:ring-white/60">
              Read the docs <Icon name="external" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="space-y-6">
          <pre className="overflow-x-auto rounded-2xl bg-kiln-2 p-6 text-sm leading-7 ring-1 ring-kiln-line">
            <code>
              <span className="text-mist/70"># first time only</span>
              {'\n'}
              <span className="text-scan">make</span> setup
              {'\n'}
              <span className="text-mist/70"># backend + app on the sample conveyor video</span>
              {'\n'}
              <span className="text-scan">make</span> demo
            </code>
          </pre>
          <div className="overflow-hidden rounded-2xl ring-1 ring-kiln-line">
            <table className="w-full text-left text-sm">
              <caption className="bg-kiln-2 px-5 py-3 text-left font-semibold">A REST API you can build on</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Path</th>
                  <th scope="col">What it does</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-kiln-line">
                {api.map(([m, p, d]) => (
                  <tr key={p}>
                    <td className="py-3 pl-5 pr-3 font-semibold text-scan">{m}</td>
                    <td className="py-3 pr-3 font-mono text-[13px] text-white">{p}</td>
                    <td className="hidden py-3 pr-5 text-mist sm:table-cell">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
