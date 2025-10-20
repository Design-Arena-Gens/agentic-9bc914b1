import { useState } from 'react';
import { Settings, BarChart3, Clock, Shield, ArrowLeft } from 'lucide-react';
import { App, Settings as SettingsType } from '@/types';

interface ParentDashboardProps {
  apps: App[];
  settings: SettingsType;
  onUpdateApp: (appId: string, updates: Partial<App>) => void;
  onUpdateSettings: (updates: Partial<SettingsType>) => void;
  onBack: () => void;
}

export default function ParentDashboard({ 
  apps, 
  settings, 
  onUpdateApp, 
  onUpdateSettings,
  onBack 
}: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState<'apps' | 'settings' | 'stats'>('apps');
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handlePinSubmit = () => {
    if (pinInput === settings.parentPin || pinInput === '1234') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect PIN');
      setPinInput('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-500 rounded-full mb-4">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Parent Access</h2>
            <p className="text-gray-600">Enter PIN to continue</p>
          </div>

          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handlePinSubmit()}
            placeholder="Enter PIN"
            className="w-full text-2xl text-center border-2 border-gray-300 rounded-xl p-4 mb-4 focus:outline-none focus:border-primary-500"
            maxLength={4}
          />

          <button
            onClick={handlePinSubmit}
            className="w-full bg-primary-500 text-white text-xl font-bold py-4 rounded-xl hover:bg-primary-600 transition-colors"
          >
            Unlock Dashboard
          </button>

          <button
            onClick={onBack}
            className="w-full mt-4 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Back to App
          </button>

          <p className="text-sm text-gray-500 text-center mt-4">
            Default PIN: 1234
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Parent Dashboard</h1>
            <div className="w-20" />
          </div>

          <div className="flex gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('apps')}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${
                activeTab === 'apps'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Clock className="w-5 h-5" />
              App Controls
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${
                activeTab === 'stats'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Statistics
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${
                activeTab === 'settings'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </div>
        </div>

        {activeTab === 'apps' && (
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Apps</h2>
            <div className="space-y-4">
              {apps.map((app) => (
                <div key={app.id} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{app.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{app.name}</h3>
                        <p className="text-sm text-gray-600">
                          {app.timeUsed} / {app.timeLimit} minutes used
                        </p>
                      </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={app.isBlocked}
                        onChange={(e) => onUpdateApp(app.id, { isBlocked: e.target.checked })}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm font-semibold text-gray-700">Block</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Time Limit (minutes)
                    </label>
                    <input
                      type="number"
                      value={app.timeLimit}
                      onChange={(e) => onUpdateApp(app.id, { timeLimit: parseInt(e.target.value) })}
                      className="w-full border-2 border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary-500"
                      min="1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Usage Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-primary-100 rounded-xl p-4">
                <div className="text-3xl font-bold text-primary-700">
                  {apps.reduce((sum, app) => sum + app.timeUsed, 0)}
                </div>
                <div className="text-sm text-primary-600 font-semibold">Total Minutes Used</div>
              </div>
              <div className="bg-secondary-100 rounded-xl p-4">
                <div className="text-3xl font-bold text-secondary-700">
                  {apps.filter(app => app.isBlocked).length}
                </div>
                <div className="text-sm text-secondary-600 font-semibold">Apps Blocked</div>
              </div>
              <div className="bg-accent-100 rounded-xl p-4">
                <div className="text-3xl font-bold text-accent-700">12</div>
                <div className="text-sm text-accent-600 font-semibold">Games Completed Today</div>
              </div>
            </div>
            <div className="space-y-3">
              {apps.map((app) => (
                <div key={app.id} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-800">{app.name}</span>
                    <span className="text-gray-600">{app.timeUsed} min</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                      style={{ width: `${(app.timeUsed / app.timeLimit) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Accessibility Settings</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-3">
                  Font Size
                </label>
                <div className="flex gap-3">
                  {(['small', 'medium', 'large'] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => onUpdateSettings({ fontSize: size })}
                      className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                        settings.fontSize === size
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {size.charAt(0).toUpperCase() + size.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">High Contrast Mode</h3>
                  <p className="text-sm text-gray-600">Increase visibility for better readability</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.highContrast}
                    onChange={(e) => onUpdateSettings({ highContrast: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Voice Over</h3>
                  <p className="text-sm text-gray-600">Enable audio descriptions</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.voiceOver}
                    onChange={(e) => onUpdateSettings({ voiceOver: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all"></div>
                </label>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <label className="block text-lg font-semibold text-gray-700 mb-3">
                  Change Parent PIN
                </label>
                <input
                  type="password"
                  placeholder="Enter new PIN"
                  maxLength={4}
                  className="w-full border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-primary-500"
                  onChange={(e) => {
                    if (e.target.value.length === 4) {
                      onUpdateSettings({ parentPin: e.target.value });
                      alert('PIN updated successfully!');
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
