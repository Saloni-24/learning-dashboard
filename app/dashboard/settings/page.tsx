'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Bell, Moon, Globe, Shield, CreditCard, LogOut,
  ChevronRight, Smartphone, Mail, Volume2
} from 'lucide-react';

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 flex-shrink-0 ${
        enabled ? 'bg-violet-500' : 'bg-white/10'
      }`}
      style={{ height: '22px', width: '40px' }}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-[3px] w-4 h-4 rounded-full bg-white shadow-sm"
      />
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="bg-[#111114] border border-white/5 rounded-2xl overflow-hidden"
    >
      <div className="px-5 py-3 border-b border-white/5">
        <h2 className="text-white/50 text-xs font-medium uppercase tracking-widest">{title}</h2>
      </div>
      <div className="divide-y divide-white/5">{children}</div>
    </motion.div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  desc,
  enabled,
  onChange,
  color = 'text-violet-400',
  bg = 'bg-violet-500/10',
}: {
  icon: any; label: string; desc: string;
  enabled: boolean; onChange: () => void;
  color?: string; bg?: string;
}) {
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium">{label}</p>
        <p className="text-white/35 text-xs mt-0.5">{desc}</p>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  );
}

function LinkRow({ icon: Icon, label, desc, color = 'text-white/40', bg = 'bg-white/5' }: {
  icon: any; label: string; desc?: string; color?: string; bg?: string;
}) {
  return (
    <button className="flex items-center gap-4 px-5 py-4 w-full hover:bg-white/3 transition-colors group">
      <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div className="flex-1 min-w-0 text-left">
        <p className="text-white text-sm font-medium">{label}</p>
        {desc && <p className="text-white/35 text-xs mt-0.5">{desc}</p>}
      </div>
      <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/40 transition-colors" />
    </button>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifs: true,
    pushNotifs: false,
    soundAlerts: true,
    darkMode: true,
    streakReminders: true,
    weeklyDigest: false,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
      <div className="max-w-2xl mx-auto space-y-4">

        <div className="mb-2">
          <h1 className="text-xl font-bold text-white">Settings</h1>
          <p className="text-white/40 text-sm mt-0.5">Manage your account and preferences</p>
        </div>

        {/* Notifications */}
        <Section title="Notifications">
          <ToggleRow
            icon={Mail} label="Email Notifications" desc="Receive updates via email"
            enabled={settings.emailNotifs} onChange={() => toggle('emailNotifs')}
            color="text-blue-400" bg="bg-blue-500/10"
          />
          <ToggleRow
            icon={Smartphone} label="Push Notifications" desc="Alerts on your device"
            enabled={settings.pushNotifs} onChange={() => toggle('pushNotifs')}
            color="text-emerald-400" bg="bg-emerald-500/10"
          />
          <ToggleRow
            icon={Volume2} label="Sound Alerts" desc="Play sounds for reminders"
            enabled={settings.soundAlerts} onChange={() => toggle('soundAlerts')}
            color="text-orange-400" bg="bg-orange-500/10"
          />
        </Section>

        {/* Learning */}
        <Section title="Learning Preferences">
          <ToggleRow
            icon={Bell} label="Streak Reminders" desc="Daily nudge to keep your streak"
            enabled={settings.streakReminders} onChange={() => toggle('streakReminders')}
            color="text-violet-400" bg="bg-violet-500/10"
          />
          <ToggleRow
            icon={Globe} label="Weekly Digest" desc="Summary of your weekly progress"
            enabled={settings.weeklyDigest} onChange={() => toggle('weeklyDigest')}
            color="text-indigo-400" bg="bg-indigo-500/10"
          />
          <ToggleRow
            icon={Moon} label="Dark Mode" desc="Always-on dark theme"
            enabled={settings.darkMode} onChange={() => toggle('darkMode')}
            color="text-slate-400" bg="bg-slate-500/10"
          />
        </Section>

        {/* Account */}
        <Section title="Account">
          <LinkRow icon={Shield} label="Privacy & Security" desc="Manage passwords and 2FA"
            color="text-emerald-400" bg="bg-emerald-500/10" />
          <LinkRow icon={CreditCard} label="Billing" desc="View plan and payment methods"
            color="text-violet-400" bg="bg-violet-500/10" />
        </Section>

        {/* Danger zone */}
        <Section title="Danger Zone">
          <LinkRow icon={LogOut} label="Sign Out" color="text-red-400" bg="bg-red-500/10" />
        </Section>

      </div>
    </main>
  );
}
