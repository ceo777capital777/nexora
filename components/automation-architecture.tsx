import { ChevronDown, Database, Inbox, ScanLine } from 'lucide-react';
import { content } from '../app/content';

const nodeIcons = [Inbox, ScanLine, Database];

export function AutomationArchitecture() {
  const architecture = content.architecture;

  return (
    <section className="shell section architecture" id="architecture" aria-labelledby="architecture-title">
      <h2 id="architecture-title">{architecture.title}</h2>
      <p className="section-lead">{architecture.description}</p>
      <ol className="architecture-flow" role="list">
        {architecture.nodes.map((node, index) => {
          const Icon = nodeIcons[index];
          return (
            <li className="architecture-node" key={node.title}>
              <details>
                <summary>
                  <span className="architecture-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="architecture-node-text"><strong>{node.title}</strong><small>{node.summary}</small></span>
                  <ChevronDown className="architecture-chevron" size={17} aria-hidden="true" />
                </summary>
                <dl>
                  <div><dt>{architecture.inputLabel}</dt><dd>{node.input}</dd></div>
                  <div><dt>{architecture.outputLabel}</dt><dd>{node.output}</dd></div>
                </dl>
              </details>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
