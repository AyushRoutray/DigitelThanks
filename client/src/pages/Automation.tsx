import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";
import cameraLive from "@/assets/camera1.jpg";
import cameraZone from "@/assets/camera2.jpg";
import camera3 from "@/assets/camera3.jpg";
import smartSwitch from "@/assets/smart-switch.svg";
import { AlertCircle, Bell, Camera, Lightbulb, Lock, Plug, Power, ShieldCheck, Wifi, Mic, Phone } from "lucide-react";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

const automationDevices = [
  {
    id: 'sticky-cam',
    name: 'Sticky Cam',
    image: cameraLive,
    logoMask: { left: '42%', top: '60%', width: '20%', height: '10%', borderRadius: '9999px' },
  },
  {
    id: '360-cam',
    name: '360° Cam',
    image: cameraZone,
    logoMask: { left: '40%', top: '62%', width: '24%', height: '10%', borderRadius: '9999px' },
  },
  {
    id: 'active-defence-cam',
    name: 'Active Defence Cam',
    image: camera3,
    logoMask: { left: '52%', top: '46%', width: '22%', height: '10%', borderRadius: '9999px' },
  },
  {
    id: 'smart-switch',
    name: 'Smart Switch',
    image: smartSwitch,
    logoMask: { left: '40%', top: '66%', width: '22%', height: '12%', borderRadius: '9999px' },
  },
  { id: 'contact-sensor', name: 'Contact Sensor', icon: AlertCircle },
  { id: 'power-strip', name: 'Power Strip (Wi-Fi)', icon: Plug },
  { id: 'robot-vacuum', name: 'Robot Vacuum (Wi-Fi)', icon: Power },
];

const sceneOptions = [
  { id: 'good-morning', title: 'Good Morning', description: 'Wake lights and coffee for a bright start.', icon: Lightbulb },
  { id: 'work-mode', title: 'Work Mode', description: 'Leave at 8 AM and AI turns off lights, locks doors, and arms cameras.', icon: Bell },
  { id: 'motion-guard', title: 'Motion Guard', description: 'Smart cameras detect motion and trigger alerts while you’re away.', icon: Camera },
  { id: 'night-shield', title: 'Night Shield', description: 'AI keeps night lights soft and watches for movement after dark.', icon: ShieldCheck },
];

export default function Automation() {
  const [talking, setTalking] = useState(false);
  const [marker, setMarker] = useState({ x: 33, y: 33 });
  const [detectionMode, setDetectionMode] = useState<'entire' | 'custom'>('custom');
  const [aiPrompt, setAiPrompt] = useState('');
  const [securityAction, setSecurityAction] = useState('Lights turned off');

  const examplePrompts = [
    'Turn off lights when no motion is detected for 10 minutes',
    'Arm cameras and lock doors at 11:00 PM',
    'When motion detected at front door, send alert and turn on spotlight',
  ];

  const securityPrompts = [
    'Send an alert and switch on floodlights when motion is detected',
    'Lock the gate and arm cameras after 10 PM',
    'Record video and notify family if a person enters the yard',
  ];

  function createAiScene() {
    // For now just log — could call API or add to scenes
    console.log('Create AI Scene:', aiPrompt);
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Home" showProfile />

      <main className="mx-auto max-w-md px-4 py-4 space-y-4">
        <Tabs defaultValue="automation" className="space-y-4">
          <TabsList className="grid grid-cols-3 gap-2 rounded-[24px] bg-slate-100 p-1">
            <TabsTrigger value="automation">Automation</TabsTrigger>
            <TabsTrigger value="devices">Devices</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          <TabsContent value="automation">
            <Card className="rounded-[28px] bg-white p-5 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Smart Home Automation</p>
                    <p className="mt-1 text-sm text-muted-foreground">Let AI run scenes, handle schedules, and trigger routines automatically.</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-[#5b1fef]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                </div>
                <div className="rounded-[28px] bg-[#eff6ff] p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-900">AI Home Assistant</p>
                  <p className="mt-2 text-[13px] leading-6">
                    Type a short instruction for the AI assistant and press "Create AI Scene" — try one of the examples below.
                  </p>

                  <Textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt((e.target as HTMLTextAreaElement).value)}
                    placeholder={"Tell your AI assistant what to do"}
                    className="mt-3 min-h-[72px]"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {examplePrompts.map((p) => (
                      <button
                        key={p}
                        onClick={() => setAiPrompt(p)}
                        className="rounded-full bg-white/90 px-3 py-1 text-xs text-slate-700 shadow-sm"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {sceneOptions.map((scene) => {
                    const Icon = scene.icon;
                    return (
                      <Card key={scene.id} className="rounded-[24px] border border-slate-200 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-[#5b1fef]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-3 text-sm font-semibold text-foreground">{scene.title}</h3>
                        <p className="mt-1 text-[11px] text-muted-foreground">{scene.description}</p>
                      </Card>
                    );
                  })}
                </div>
                <Button onClick={createAiScene} disabled={!aiPrompt} className="w-full rounded-2xl bg-[#ff4d67] text-white hover:bg-[#e13f59] disabled:opacity-50">Create AI Scene</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="devices">
            <div className="space-y-4">
              <Card className="rounded-[28px] bg-white p-6 shadow-sm">
                <div className="space-y-4 text-center">
                  <div>
                    <p className="text-lg font-semibold text-foreground">Searching for nearby devices...</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Make sure the device is powered on and in <span className="font-semibold text-[#5b1fef]">pairing mode</span>.
                    </p>
                  </div>
                  <div className="relative mx-auto flex h-60 w-60 items-center justify-center rounded-full bg-slate-100 p-6 shadow-inner sm:h-56 sm:w-56 overflow-hidden">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-slate-100" />
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_rgba(91,31,239,0.16),_transparent_60%)]" />
                    <div className="absolute inset-6 rounded-full border border-slate-200" />
                    <div className="absolute inset-12 rounded-full border border-slate-200/70" />
                    <div className="absolute inset-20 rounded-full border border-slate-200/70" />
                    <div className="absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5b1fef]/30 animate-ping" />
                    <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5b1fef] shadow-[0_0_20px_rgba(91,31,239,0.35)]" />
                    <div className="absolute inset-0 rounded-full">
                      <div className="absolute bottom-0 left-1/2 h-1/2 w-0.5 -translate-x-1/2 origin-bottom rounded-full bg-[#5b1fef] opacity-90 animate-spin" />
                    </div>
                  </div>
                </div>
              </Card>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Add Manually</p>
                    <h2 className="text-lg font-semibold text-foreground">Available Devices</h2>
                  </div>
                  <button className="text-sm font-semibold text-[#5b1fef]">Add Manually</button>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {automationDevices.slice(0, 4).map((device) => {
                      const Icon = device.icon;
                      return (
                        <Card key={device.id} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                          {device.image ? (
                            <div className="relative">
                              <img src={device.image} alt={device.name} className="h-24 w-full object-cover" />
                              {device.logoMask ? (
                                <div
                                  className="absolute bg-white/90"
                                  style={device.logoMask}
                                />
                              ) : null}
                            </div>
                          ) : (
                            <div className="flex h-24 w-full items-center justify-center bg-slate-100">
                              <Icon className="h-10 w-10 text-slate-400" />
                            </div>
                          )}
                          <div className="p-3 text-center">
                            <p className="text-[12px] font-semibold text-foreground">{device.name}</p>
                          </div>
                        </Card>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {automationDevices.slice(4).map((device) => {
                      const Icon = device.icon;
                      return (
                        <Card key={device.id} className="rounded-[22px] p-3 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#f4f2ff] text-[#5b1fef]">
                            <Icon className="h-6 w-6" />
                          </div>
                          <p className="text-[12px] font-semibold text-foreground">{device.name}</p>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="space-y-4">
              <Card className="rounded-[28px] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Security Feed</p>
                    <p className="mt-1 text-sm text-muted-foreground">View live footage, alerts, and AI security settings.</p>
                  </div>
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">Live</span>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-[24px] bg-slate-100">
                  <div className="relative h-56 w-full" onClick={(e:any) => {
                    if (detectionMode !== 'custom') return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    setMarker({ x, y });
                  }}>
                    <img src={cameraLive} alt="Live security feed" className="h-56 w-full object-cover" />
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute left-0 right-0 top-16 h-px bg-white/40 opacity-80 animate-pulse" />
                      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/10 animate-ping" />
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/95 px-4 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                        DigiTel
                      </div>
                    </div>
                    <div className="absolute left-0 right-0 top-0 h-10 bg-white/90" />
                    {/* Marker positioned by percentage (only for custom mode) */}
                    {detectionMode === 'custom' && (
                      <div style={{ left: `${marker.x}%`, top: `${marker.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <span className="absolute inline-flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-400 opacity-30 animate-ping" />
                          <span className="inline-block h-3 w-3 rounded-full bg-red-500 shadow-lg" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Top-left live indicator */}
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                    <span className="inline-block h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    Live
                  </div>

                  {/* Bottom-left motion pill */}
                  <div className="absolute left-3 bottom-3 rounded-full bg-black/70 px-3 py-2 text-[11px] font-semibold text-white shadow-md">
                    Motion detected • 08:14 AM • Front door
                  </div>

                  <div className="mt-3 px-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-[#eef2ff] flex items-center justify-center text-[#5b1fef]">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Talk to loved ones</p>
                          <p className="text-xs text-muted-foreground">Two-way audio — press to speak</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-end gap-1">
                          <span className="h-5 w-1 bg-green-400 animate-pulse" style={{ animationDelay: '0s' }} />
                          <span className="h-7 w-1 bg-green-400 animate-pulse" style={{ animationDelay: '0.08s' }} />
                          <span className="h-4 w-1 bg-green-400 animate-pulse" style={{ animationDelay: '0.16s' }} />
                        </div>
                        <Button onClick={() => setTalking(!talking)} className="rounded-full px-3 py-2">
                          {talking ? (
                            <span className="flex items-center gap-2"><Mic className="h-4 w-4" />Talking...</span>
                          ) : (
                            <span className="flex items-center gap-2"><Mic className="h-4 w-4" />Talk</span>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-[24px] bg-slate-50 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">AI Alert</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">Person detected</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">The camera feed flagged movement within the custom zone.</p>
                  </div>
                  <div className="rounded-[24px] bg-slate-50 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Auto Action</p>
                    <Textarea
                      value={securityAction}
                      onChange={(e) => setSecurityAction((e.target as HTMLTextAreaElement).value)}
                      className="mt-2 min-h-[72px] bg-white"
                      placeholder="Describe the auto action here"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      {securityPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          onClick={() => setSecurityAction(prompt)}
                          className="rounded-full bg-white/90 px-3 py-1 text-xs text-slate-700 shadow-sm"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="rounded-[28px] bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Detection Zone</p>
                    <p className="mt-1 text-sm text-muted-foreground">Camera should detect events in:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => setDetectionMode('entire')} className={`rounded-full px-3 py-2 text-xs font-semibold ${detectionMode === 'entire' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>Entire Screen</button>
                    <button onClick={() => setDetectionMode('custom')} className={`rounded-full px-3 py-2 text-xs font-semibold ${detectionMode === 'custom' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>Custom Zone</button>
                  </div>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-[24px] border border-slate-200 bg-slate-100">
                  <img src={cameraZone} alt="Custom detection zone preview" className="h-48 w-full object-cover opacity-95" />
                  <div className="absolute inset-x-0 top-0 h-10 bg-white/90" />
                  <div className="absolute left-1/2 bottom-2 -translate-x-1/2 rounded-full bg-white/95 px-4 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    DigiTel
                  </div>
                  {detectionMode === 'custom' ? (
                    <div className="absolute left-8 top-8 h-28 w-36 rounded-[24px] border-2 border-red-500 bg-red-500/10" />
                  ) : (
                    <div className="absolute inset-0 rounded-[24px] ring-2 ring-slate-200/50" />
                  )}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                    {detectionMode === 'custom' ? 'Custom Zone Active' : 'Entire Screen Active'}
                  </div>
                </div>

                <Button className="mt-5 w-full rounded-2xl bg-[#111827] text-white hover:bg-[#111111]">Save Detection Zone</Button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
