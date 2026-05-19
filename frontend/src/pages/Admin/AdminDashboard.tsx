import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, DollarSign, Stethoscope, Activity, CheckCircle2 } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  const stats = [
    { label: 'Total Patients', value: '1,248', icon: Users, color: 'text-blue-600' },
    { label: 'Today Reservations', value: '42', icon: Calendar, color: 'text-emerald-600' },
    { label: 'Monthly Revenue', value: 'EGP 128,500', icon: DollarSign, color: 'text-amber-600' },
    { label: 'Active Doctors', value: '24', icon: Stethoscope, color: 'text-indigo-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter font-sans not-italic">Executive Dashboard</h1>
        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1">Real-time Center Analytics & Overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-md transition-all hover:translate-y-[-2px]">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-gray-50 rounded-2xl ${stat.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <h2 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-md p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900 text-lg">Recent Appointments</h3>
              <button onClick={() => navigate('/reception')} className="text-blue-600 text-sm font-semibold hover:underline cursor-pointer">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { patient: 'Ahmed Hassan', doctor: 'Dr. Sarah Ahmed', time: '09:30 AM', status: 'Completed', type: 'Consultation' },
                { patient: 'Mona Ali', doctor: 'Dr. Khaled Omar', time: '10:00 AM', status: 'In Progress', type: 'Examination' },
                { patient: 'Omar Farouk', doctor: 'Dr. Laila Samir', time: '10:30 AM', status: 'Waiting', type: 'Dental Scrub' },
              ].map((apt, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">
                      {apt.patient[0]}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{apt.patient}</div>
                      <div className="text-[10px] text-gray-500">{apt.doctor} • {apt.type}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-gray-900">{apt.time}</div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                      apt.status === 'In Progress' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                    }`}>{apt.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* System Health Panel */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-blue-600 animate-pulse" />
                <h3 className="font-bold text-gray-900 text-lg">System Health</h3>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3" /> Optimal
              </span>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                  <span>Database Latency</span>
                  <span className="text-emerald-600">12ms</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-[15%] h-full bg-emerald-500 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                  <span>Server Memory Usage</span>
                  <span className="text-blue-600">42%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-[42%] h-full bg-blue-600 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                  <span>Sync Terminal Status</span>
                  <span className="text-gray-900">4 / 4 Online</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-blue-600 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Overview */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-4">Financial Settings</h3>
            <p className="text-gray-400 text-xs leading-relaxed mb-6">
              Configure strict initial deposits, pricing schemas, and real-time payment gateway triggers.
            </p>
            <button onClick={() => navigate('/admin/settings')} className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold text-xs shadow-md hover:bg-gray-800 transition-all cursor-pointer uppercase tracking-wider">
              Manage Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
