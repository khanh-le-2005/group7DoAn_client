import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaShieldVirus, FaServer, FaUserShield, FaChartLine, FaWindows, FaLinux, FaApple, FaDownload, FaCopy, FaGooglePlay, FaMobileAlt } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';

const data = [
  { name: 'T2', threats: 40, blocked: 24 },
  { name: 'T3', threats: 30, blocked: 13 },
  { name: 'T4', threats: 20, blocked: 98 },
  { name: 'T5', threats: 27, blocked: 39 },
  { name: 'T6', threats: 18, blocked: 48 },
  { name: 'T7', threats: 23, blocked: 38 },
  { name: 'CN', threats: 34, blocked: 43 },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [installOs, setInstallOs] = useState<'windows' | 'linux' | 'macos'>('windows');

  // Mock connection info
  const serverIp = "59.153.224.241";
  const agentKey = "MDAxIGFnZW50LTEgMTkyLjE2OC4xLjUgN2VlMmE4ZDJlY2U1..."; 

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(t('dashboard.install.windows.s2_copied'));
  };

  return (
    <div className="min-h-screen bg-brand-navy text-white pt-20 pb-12 px-4 sm:px-6 lg:px-8">
       <div className="max-w-7xl mx-auto">
          <div className="mb-8 border-b border-gray-700 pb-4">
             <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
             <p className="text-gray-400 mt-1">{t('dashboard.welcome')} <span className="text-brand-accent font-semibold">{user?.name}</span> ({user?.email})</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {[
              { label: t('dashboard.stats.threats_blocked'), value: '1,284', icon: <FaShieldVirus />, color: 'text-green-400' },
              { label: t('dashboard.stats.uptime'), value: '99.9%', icon: <FaServer />, color: 'text-blue-400' },
              { label: t('dashboard.stats.active_users'), value: '12', icon: <FaUserShield />, color: 'text-brand-accent' },
              { label: t('dashboard.stats.traffic'), value: '4.2 TB', icon: <FaChartLine />, color: 'text-purple-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-brand-light overflow-hidden shadow rounded-lg border border-gray-700">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className={`text-3xl ${stat.color}`}>
                        {stat.icon}
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-400 truncate">{stat.label}</dt>
                        <dd className="text-lg font-medium text-white">{stat.value}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-brand-light rounded-lg border border-gray-700 p-6 mb-8">
             <h3 className="text-lg font-medium leading-6 text-white mb-4">{t('dashboard.chart.title')}</h3>
             <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#112240', borderColor: '#374151', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Bar dataKey="threats" name={t('dashboard.chart.detected')} fill="#EF4444" />
                    <Bar dataKey="blocked" name={t('dashboard.chart.processed')} fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Installation Guide Section */}
          <div className="bg-brand-light rounded-lg border border-gray-700 mb-8 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 bg-brand-navy/30 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-bold text-white flex items-center">
                <FaDownload className="mr-2 text-brand-accent" /> {t('dashboard.install.title')}
              </h3>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* OS Selection */}
                <div className="col-span-1 space-y-2">
                   <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-semibold">{t('dashboard.install.step1')}</p>
                   <button 
                    onClick={() => setInstallOs('windows')}
                    className={`w-full flex items-center p-3 rounded-md border transition-all ${installOs === 'windows' ? 'bg-brand-accent/10 border-brand-accent text-brand-accent' : 'bg-brand-navy border-gray-700 text-gray-400 hover:bg-gray-700'}`}
                   >
                     <FaWindows className="text-xl mr-3" /> {t('dashboard.install.step1_windows')}
                   </button>
                   <button 
                    onClick={() => setInstallOs('linux')}
                    className={`w-full flex items-center p-3 rounded-md border transition-all ${installOs === 'linux' ? 'bg-brand-accent/10 border-brand-accent text-brand-accent' : 'bg-brand-navy border-gray-700 text-gray-400 hover:bg-gray-700'}`}
                   >
                     <FaLinux className="text-xl mr-3" /> {t('dashboard.install.step1_linux')}
                   </button>
                   <button 
                    onClick={() => setInstallOs('macos')}
                    className={`w-full flex items-center p-3 rounded-md border transition-all ${installOs === 'macos' ? 'bg-brand-accent/10 border-brand-accent text-brand-accent' : 'bg-brand-navy border-gray-700 text-gray-400 hover:bg-gray-700'}`}
                   >
                     <FaApple className="text-xl mr-3" /> {t('dashboard.install.step1_macos')}
                   </button>
                </div>

                {/* Instructions */}
                <div className="col-span-1 md:col-span-2">
                   <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-semibold">{t('dashboard.install.step2')}</p>
                   
                   <div className="bg-brand-navy rounded-lg p-6 border border-gray-700 h-full">
                      {installOs === 'windows' && (
                        <div className="space-y-4">
                          <div className="flex items-start">
                            <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">1</div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-white">{t('dashboard.install.windows.s1_title')}</p>
                              <a href="#" className="text-brand-accent text-sm hover:underline flex items-center mt-1">
                                <FaDownload className="mr-1" /> {t('dashboard.install.windows.s1_desc')}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start">
                             <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">2</div>
                             <div className="ml-3">
                               <p className="text-sm font-medium text-white">{t('dashboard.install.windows.s2_title')}</p>
                               <p className="text-sm text-gray-400 mt-1">{t('dashboard.install.windows.s2_desc')}</p>
                               <div className="mt-2 flex items-center bg-black rounded px-3 py-2 border border-gray-700 w-max">
                                 <code className="text-green-400 font-mono text-sm">{serverIp}</code>
                                 <button onClick={() => copyToClipboard(serverIp)} className="ml-3 text-gray-500 hover:text-white"><FaCopy /></button>
                               </div>
                             </div>
                          </div>
                          <div className="flex items-start">
                             <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">3</div>
                             <div className="ml-3">
                               <p className="text-sm font-medium text-white">{t('dashboard.install.windows.s3_title')}</p>
                               <p className="text-sm text-gray-400 mt-1">{t('dashboard.install.windows.s3_desc')}</p>
                               <div className="mt-2 bg-black rounded p-3 border border-gray-700 relative group">
                                 <code className="text-green-400 font-mono text-xs break-all">{agentKey}</code>
                                 <button onClick={() => copyToClipboard(agentKey)} className="absolute top-2 right-2 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"><FaCopy /></button>
                               </div>
                             </div>
                          </div>
                        </div>
                      )}

                      {installOs === 'linux' && (
                        <div className="space-y-4">
                           <div className="flex items-start">
                            <div className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">1</div>
                            <div className="ml-3 w-full">
                              <p className="text-sm font-medium text-white">{t('dashboard.install.linux.s1_title')}</p>
                              <div className="mt-2 bg-black rounded p-3 border border-gray-700 font-mono text-sm">
                                <div className="flex justify-between text-gray-500 text-xs mb-1"><span>BASH</span> <FaCopy className="cursor-pointer hover:text-white" onClick={() => copyToClipboard("wget -q -O - https://updates.atomicorp.com/installers/atomic | sudo bash\nsudo yum install ossec-hids-agent")} /></div>
                                <p className="text-green-400">wget -q -O - https://updates.atomicorp.com/installers/atomic | sudo bash</p>
                                <p className="text-green-400">sudo yum install ossec-hids-agent</p>
                              </div>
                            </div>
                          </div>
                           <div className="flex items-start">
                            <div className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">2</div>
                            <div className="ml-3 w-full">
                              <p className="text-sm font-medium text-white">{t('dashboard.install.linux.s2_title')}</p>
                              <div className="mt-2 bg-black rounded p-3 border border-gray-700 font-mono text-sm">
                                <div className="flex justify-between text-gray-500 text-xs mb-1"><span>BASH</span></div>
                                <p className="text-yellow-300">{t('dashboard.install.linux.desc_import')}</p>
                                <p className="text-green-400">sudo /var/ossec/bin/manage_agents -i {agentKey.substring(0, 15)}...</p>
                                <p className="text-yellow-300 mt-2">{t('dashboard.install.linux.desc_config')}</p>
                                <p className="text-green-400">sudo sed -i "s/MANAGER_IP/{serverIp}/g" /var/ossec/etc/ossec.conf</p>
                                <p className="text-yellow-300 mt-2">{t('dashboard.install.linux.desc_restart')}</p>
                                <p className="text-green-400">sudo systemctl restart ossec-hids</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                       {installOs === 'macos' && (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                           <FaApple className="text-5xl text-gray-600 mb-4" />
                           <p className="text-white font-medium">{t('dashboard.install.macos.msg')}</p>
                           <p className="text-gray-400 text-sm mt-2">{t('dashboard.install.macos.sub')}</p>
                           <button className="mt-4 text-brand-accent border border-brand-accent px-4 py-2 rounded hover:bg-brand-accent/10 transition">{t('dashboard.install.macos.btn')}</button>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile App Download Section */}
          <div className="bg-gradient-to-r from-brand-navy to-brand-blue/10 rounded-lg border border-brand-blue/20 p-6 mb-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl pointer-events-none"></div>
             
             <div className="relative z-10 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-xl font-bold text-white flex items-center mb-2">
                   <FaMobileAlt className="mr-3 text-brand-accent text-2xl" /> 
                   {t('dashboard.mobile.title')}
                </h3>
                <p className="text-gray-400 max-w-2xl">
                   {t('dashboard.mobile.desc')}
                </p>
             </div>

             <div className="flex flex-col sm:flex-row gap-3 relative z-10 flex-shrink-0">
                <button className="flex items-center bg-black border border-gray-600 rounded-lg px-4 py-2 hover:bg-gray-900 transition border-white/20">
                    <FaApple className="text-2xl mr-2" />
                    <div className="text-left">
                        <div className="text-[10px] leading-none text-gray-400">{t('dashboard.mobile.download_on')}</div>
                        <div className="text-sm font-bold leading-tight">App Store</div>
                    </div>
                 </button>
                 <button className="flex items-center bg-black border border-gray-600 rounded-lg px-4 py-2 hover:bg-gray-900 transition border-white/20">
                    <FaGooglePlay className="text-xl mr-2 ml-1" />
                    <div className="text-left ml-2">
                        <div className="text-[10px] leading-none text-gray-400">{t('dashboard.mobile.get_it')}</div>
                        <div className="text-sm font-bold leading-tight">Google Play</div>
                    </div>
                 </button>
             </div>
          </div>

          <div className="bg-brand-light shadow overflow-hidden sm:rounded-lg border border-gray-700">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-white">{t('dashboard.profile.title')}</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-400">{t('dashboard.profile.desc')}</p>
            </div>
            <div className="border-t border-gray-700">
              <dl>
                <div className="bg-brand-navy/50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-400">{t('dashboard.profile.name')}</dt>
                  <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2">{user?.name}</dd>
                </div>
                <div className="bg-brand-light px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-400">{t('dashboard.profile.email')}</dt>
                  <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2">{user?.email}</dd>
                </div>
                 <div className="bg-brand-navy/50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-400">{t('dashboard.profile.role')}</dt>
                  <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2 uppercase">{user?.role}</dd>
                </div>
                <div className="bg-brand-light px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-400">{t('dashboard.profile.id')}</dt>
                  <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2">{user?.id}</dd>
                </div>
              </dl>
            </div>
          </div>
       </div>
    </div>
  );
};

export default Dashboard;