'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  
  // Profile State
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@churnsense.ai'
  });
  
  // Profile Save State
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Derived Avatar Initials
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'AD';
  };

  // Team Invite State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [isInviting, setIsInviting] = useState(false);
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, init: 'AD', name: 'Admin User (You)', email: 'admin@churnsense.ai', role: 'Owner', lastActive: 'Just now', color: 'blue' },
    { id: 2, init: 'SJ', name: 'Sarah Jenkins', email: 'sarah.j@churnsense.ai', role: 'Data Scientist', lastActive: '2 hours ago', color: 'emerald' },
    { id: 3, init: 'MK', name: 'Mike Ross', email: 'mike.r@churnsense.ai', role: 'Viewer', lastActive: 'Yesterday', color: 'amber' },
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000); // Hide success message after 3s
    }, 1500);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setIsInviting(true);
    setTimeout(() => {
      setTeamMembers(prev => [
        ...prev,
        {
          id: Date.now(),
          init: inviteEmail.substring(0, 2).toUpperCase(),
          name: 'Pending Invite',
          email: inviteEmail,
          role: 'Viewer',
          lastActive: 'Invite Sent',
          color: 'slate'
        }
      ]);
      setIsInviting(false);
      setIsModalOpen(false);
      setInviteEmail('');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 my-8 flex gap-8">
      
      {/* Sidebar Navigation */}
      <div className="w-64 shrink-0 space-y-1">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">Settings</h2>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Profile Settings
        </button>
        <button 
          onClick={() => setActiveTab('preferences')}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'preferences' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Account Preferences
        </button>
        <button 
          onClick={() => setActiveTab('team')}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'team' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Team Access
        </button>
        <div className="pt-4 mt-4 border-t border-slate-200">
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
            Delete Account
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-8 min-h-[600px] relative">
        
        {activeTab === 'profile' && (
          <div className="animate-[fadeIn_0.2s_ease-out]">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Profile Settings</h1>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold text-3xl shadow-sm border-4 border-white ring-2 ring-slate-100">
                {getInitials(profile.name)}
              </div>
              <div>
                <button className="bg-slate-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-slate-800 transition-colors mb-2">Upload new avatar</button>
                <p className="text-xs text-slate-500">JPG, GIF or PNG. 1MB max.</p>
              </div>
            </div>
            
            <form onSubmit={handleSave} className="space-y-6 max-w-xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  required 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  required 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <input type="text" disabled defaultValue="System Administrator" className="w-full px-4 py-2 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg outline-none cursor-not-allowed" />
              </div>
              
              <div className="flex items-center gap-4 pt-2">
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400 flex items-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : 'Save Changes'}
                </button>

                {saveSuccess && (
                  <span className="text-emerald-600 text-sm font-bold flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Profile updated securely!
                  </span>
                )}
              </div>
            </form>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="animate-[fadeIn_0.2s_ease-out]">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Account Preferences</h1>
            <div className="space-y-6 max-w-xl">
              <div className="flex items-center justify-between py-4 border-b border-slate-100">
                <div>
                  <h3 className="font-medium text-slate-900">Email Notifications</h3>
                  <p className="text-sm text-slate-500">Receive weekly churn summary reports.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-slate-100">
                <div>
                  <h3 className="font-medium text-slate-900">Risk Alerts</h3>
                  <p className="text-sm text-slate-500">SMS alerts when Global Risk Index exceeds 5%.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="animate-[fadeIn_0.2s_ease-out]">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-slate-900">Team Access</h1>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-slate-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-slate-800 transition-colors shadow-md"
              >
                Invite Member
              </button>
            </div>
            
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Member</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Last Active</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teamMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-${member.color}-100 text-${member.color}-600 flex items-center justify-center font-bold text-xs`}>
                          {member.init}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{member.name}</p>
                          <p className="text-xs text-slate-500">{member.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 bg-${member.role === 'Owner' ? 'purple' : member.role === 'Data Scientist' ? 'blue' : 'slate'}-100 text-${member.role === 'Owner' ? 'purple' : member.role === 'Data Scientist' ? 'blue' : 'slate'}-700 text-xs rounded-full font-bold`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{member.lastActive}</td>
                      <td className="px-6 py-4 text-right">
                        {member.role !== 'Owner' && (
                          <button className="text-slate-400 hover:text-slate-900 text-sm font-medium">Edit</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Invite Modal Overlay */}
            {isModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900">Invite Team Member</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <form onSubmit={handleInvite} className="p-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          placeholder="colleague@churnsense.ai" 
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                        <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                          <option>Viewer</option>
                          <option>Data Scientist</option>
                          <option>Admin</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-8 flex justify-end gap-3">
                      <button 
                        type="button" 
                        onClick={() => setIsModalOpen(false)}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        disabled={isInviting}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400 flex items-center"
                      >
                        {isInviting ? 'Sending Invite...' : 'Send Invitation'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
