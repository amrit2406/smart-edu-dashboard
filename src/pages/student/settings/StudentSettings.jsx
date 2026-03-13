import { useState } from 'react';
import { User, Bell, Lock, Palette, Globe, Save, Camera, Shield } from 'lucide-react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import InputField from '../../../components/common/InputField';
import PageWrapper from '../../../components/layout/PageWrapper';

const StudentSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@student.edu',
    phone: '+1 234 567 8900',
    grade: '12th Grade',
    studentId: 'STU-2024-001',
    bio: 'Passionate about mathematics and problem-solving. Aspiring to pursue a career in data science.',
  });

  const [notifications, setNotifications] = useState({
    emailLectures: true,
    emailAssignments: true,
    emailGrades: true,
    pushReminders: true,
    pushMessages: true,
    pushUpdates: false,
  });

  const [password, setPassword] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field) => {
    setNotifications((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <PageWrapper title="Settings" subtitle="Manage your account preferences">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <Card className="p-2">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
              
              {/* Avatar */}
              <div className="flex items-center gap-6 mb-8 pb-6 border-b border-border">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h4 className="text-xl font-semibold">{profile.firstName} {profile.lastName}</h4>
                  <p className="text-muted-foreground">{profile.grade}</p>
                  <p className="text-sm text-muted-foreground">ID: {profile.studentId}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="First Name"
                  value={profile.firstName}
                  onChange={(e) => handleProfileChange('firstName', e.target.value)}
                />
                <InputField
                  label="Last Name"
                  value={profile.lastName}
                  onChange={(e) => handleProfileChange('lastName', e.target.value)}
                />
                <InputField
                  label="Email Address"
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                />
                <InputField
                  label="Phone Number"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleProfileChange('phone', e.target.value)}
                />
                <InputField
                  label="Grade"
                  value={profile.grade}
                  disabled
                />
                <InputField
                  label="Student ID"
                  value={profile.studentId}
                  disabled
                />
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => handleProfileChange('bio', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-6 pt-6 border-t border-border">
                <Button variant="primary" icon={Save}>
                  Save Changes
                </Button>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4">Email Notifications</h4>
                  <div className="space-y-4">
                    {[
                      { key: 'emailLectures', label: 'Lecture reminders', description: 'Get notified before scheduled lectures' },
                      { key: 'emailAssignments', label: 'Assignment deadlines', description: 'Get reminders for upcoming due dates' },
                      { key: 'emailGrades', label: 'Grade updates', description: 'Get notified when grades are posted' },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications[item.key]}
                            onChange={() => handleNotificationChange(item.key)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-4">Push Notifications</h4>
                  <div className="space-y-4">
                    {[
                      { key: 'pushReminders', label: 'Study reminders', description: 'Daily study session reminders' },
                      { key: 'pushMessages', label: 'Teacher messages', description: 'Direct messages from teachers' },
                      { key: 'pushUpdates', label: 'Platform updates', description: 'New features and improvements' },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications[item.key]}
                            onChange={() => handleNotificationChange(item.key)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6 pt-6 border-t border-border">
                <Button variant="primary" icon={Save}>
                  Save Preferences
                </Button>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
              
              <div className="max-w-md space-y-6">
                <InputField
                  label="Current Password"
                  type="password"
                  value={password.current}
                  onChange={(e) => setPassword({ ...password, current: e.target.value })}
                  placeholder="Enter current password"
                />
                <InputField
                  label="New Password"
                  type="password"
                  value={password.new}
                  onChange={(e) => setPassword({ ...password, new: e.target.value })}
                  placeholder="Enter new password"
                />
                <InputField
                  label="Confirm New Password"
                  type="password"
                  value={password.confirm}
                  onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                  placeholder="Confirm new password"
                />
              </div>

              <div className="mt-8 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <h4 className="font-medium">Two-Factor Authentication</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Add an extra layer of security to your account by enabling two-factor authentication.
                </p>
                <Button variant="outline" size="sm">
                  Enable 2FA
                </Button>
              </div>

              <div className="flex justify-end mt-6 pt-6 border-t border-border">
                <Button variant="primary" icon={Lock}>
                  Update Password
                </Button>
              </div>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Appearance Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4">Theme</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {['light', 'dark', 'system'].map((theme) => (
                      <button
                        key={theme}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className={`w-full h-20 rounded-lg mb-3 ${
                          theme === 'light' ? 'bg-white border border-gray-200' :
                          theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-r from-white to-gray-900'
                        }`} />
                        <p className="font-medium capitalize">{theme}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-4">Language</h4>
                  <div className="relative w-full max-w-xs">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <select className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-background">
                      <option value="en">English (US)</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-4">Font Size</h4>
                  <div className="flex gap-3">
                    {['Small', 'Medium', 'Large'].map((size) => (
                      <button
                        key={size}
                        className={`px-4 py-2 rounded-lg border transition-colors ${
                          size === 'Medium' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6 pt-6 border-t border-border">
                <Button variant="primary" icon={Save}>
                  Save Settings
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default StudentSettings;
