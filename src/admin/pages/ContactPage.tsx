import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import ListItemEditor from '../components/ListItemEditor';
import SaveButton from '../components/SaveButton';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { ContactData, TerminalCommand, CommandType } from '../../types/portfolio';
import { ChevronDown, ChevronUp } from 'lucide-react';

const COMMAND_TYPES: CommandType[] = ['success', 'info', 'error'];

export default function ContactPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('contact');
  const [contact, setContact] = useState<ContactData>({
    ...data.contact,
    terminalCommands: { ...data.contact.terminalCommands },
  });
  const [expandedCmd, setExpandedCmd] = useState<string | null>(null);

  function setField<K extends keyof ContactData>(key: K, value: ContactData[K]) {
    setContact(prev => ({ ...prev, [key]: value }));
  }

  function updateCmd(key: string, field: keyof TerminalCommand, value: unknown) {
    setContact(prev => ({
      ...prev,
      terminalCommands: {
        ...prev.terminalCommands,
        [key]: { ...prev.terminalCommands[key], [field]: value },
      },
    }));
  }

  return (
    <div>
      <PageHeader title="Contact" description="Edit contact info and terminal commands" />

      <div className="p-8 max-w-2xl space-y-6">
        {/* Contact Fields */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Contact Info</h2>
          <FieldEditor label="Email" value={contact.email} onChange={v => setField('email', v)} />
          <FieldEditor label="Phone" value={contact.phone} onChange={v => setField('phone', v)} />
          <FieldEditor label="WhatsApp (digits only)" value={contact.whatsapp} onChange={v => setField('whatsapp', v)} />
          <FieldEditor label="Location" value={contact.location} onChange={v => setField('location', v)} />
          <FieldEditor label="LinkedIn URL" value={contact.linkedinUrl} onChange={v => setField('linkedinUrl', v)} />
          <FieldEditor label="LinkedIn Handle (display)" value={contact.linkedinHandle} onChange={v => setField('linkedinHandle', v)} />
          <FieldEditor label="CV Path" value={contact.cvPath} onChange={v => setField('cvPath', v)} placeholder="/cv-marcio-mendes.pdf" />
          <FieldEditor label="CV Download Filename" value={contact.cvDownloadName} onChange={v => setField('cvDownloadName', v)} />
          <FieldEditor label="Status Message" value={contact.statusMessage} onChange={v => setField('statusMessage', v)} />
        </div>

        {/* Terminal Commands */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-4">Terminal Commands</h2>
          <div className="space-y-2">
            {Object.entries(contact.terminalCommands).map(([key, cmd]) => (
              <div key={key} className="border border-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedCmd(expandedCmd === key ? null : key)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-800/50"
                >
                  <div className="flex items-center gap-3">
                    <code className="text-green-400 text-sm font-mono">{key}</code>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      cmd.type === 'success' ? 'bg-green-900/40 text-green-400' :
                      cmd.type === 'info' ? 'bg-blue-900/40 text-blue-400' :
                      'bg-red-900/40 text-red-400'
                    }`}>{cmd.type}</span>
                  </div>
                  {expandedCmd === key ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>

                {expandedCmd === key && (
                  <div className="px-4 pb-4 space-y-3 border-t border-gray-800 pt-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Response Type</label>
                      <select
                        value={cmd.type}
                        onChange={e => updateCmd(key, 'type', e.target.value as CommandType)}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2
                                   text-white focus:outline-none focus:border-blue-500 text-sm"
                      >
                        {COMMAND_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <ListItemEditor
                      label="Output lines"
                      items={cmd.output}
                      onChange={v => updateCmd(key, 'output', v)}
                      placeholder="Output line..."
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <SaveButton onClick={() => save(contact)} loading={saving} />
      </div>
    </div>
  );
}
