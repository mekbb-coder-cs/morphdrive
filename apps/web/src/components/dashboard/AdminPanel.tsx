import React, { useState } from "react";
import {
  useDashboardStore,
  DashboardRole,
  AdminUserRow,
  EditablePart,
  EditableStep,
} from "../../stores/useDashboardStore";
import { MACHINES_LIST } from "../../data/machinesData";
import {
  Upload,
  Layers,
  Users,
  Shield,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Search,
  Wrench,
  Cpu,
  Save,
  X,
  FileBox,
} from "lucide-react";

type AdminTab = "upload" | "parts-steps" | "users";

export const AdminPanel: React.FC = () => {
  const {
    adminUsers,
    selectedAdminMachineId,
    editableParts,
    editableSteps,
    setSelectedAdminMachine,
    updateUserRole,
    toggleUserStatus,
    addUser,
    updatePart,
    updateStep,
    uploadNewModel,
  } = useDashboardStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("upload");

  // Upload Form State
  const [modelName, setModelName] = useState("");
  const [modelCategory, setModelCategory] = useState("Aerospace Kinematics");
  const [modelDifficulty, setModelDifficulty] = useState<"BEGINNER" | "INTERMEDIATE" | "ADVANCED">(
    "INTERMEDIATE"
  );
  const [modelDescription, setModelDescription] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Parts/Steps Sub-tab
  const [editorSubTab, setEditorSubTab] = useState<"parts" | "steps">("parts");
  const [editingPart, setEditingPart] = useState<EditablePart | null>(null);
  const [editingStep, setEditingStep] = useState<EditableStep | null>(null);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // User Management State
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<DashboardRole>("STUDENT");

  // Handle Model Upload Submission
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modelName.trim()) return;

    uploadNewModel({
      name: modelName.trim(),
      category: modelCategory,
      difficulty: modelDifficulty,
      description: modelDescription.trim() || "CAD assembly uploaded via MorphDrive Admin Console.",
      fileName: uploadedFile ? uploadedFile.name : `${modelName.toLowerCase().replace(/\s+/g, "_")}.glb`,
    });

    setUploadSuccess(true);
    setModelName("");
    setModelDescription("");
    setUploadedFile(null);
    setTimeout(() => setUploadSuccess(false), 5000);
  };

  // Handle Part Save
  const handleSavePart = () => {
    if (!editingPart) return;
    updatePart(selectedAdminMachineId, editingPart.id, editingPart);
    setSaveSuccessMsg(`Part "${editingPart.displayName}" updated successfully.`);
    setEditingPart(null);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  // Handle Step Save
  const handleSaveStep = () => {
    if (!editingStep) return;
    updateStep(selectedAdminMachineId, editingStep.order, editingStep);
    setSaveSuccessMsg(`Step ${editingStep.order} updated successfully.`);
    setEditingStep(null);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  // Handle Add User
  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    addUser(newUserName.trim(), newUserEmail.trim(), newUserRole);
    setNewUserName("");
    setNewUserEmail("");
    setShowAddUserModal(false);
  };

  const currentParts = editableParts[selectedAdminMachineId] || [];
  const currentSteps = editableSteps[selectedAdminMachineId] || [];

  const filteredUsers = adminUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ── Top Admin Header ── */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1c1429]/95 via-[#130e20]/90 to-[#0a0814]/95 border border-purple-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 z-10">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/40 text-purple-300 shadow-xl shadow-purple-500/15">
            <Shield size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-lg text-white">System Administration Console</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                ROOT PRIVILEGES
              </span>
            </div>
            <div className="text-xs text-gray-400">
              3D CAD Asset Ingestion, Part Hierarchy Modification &amp; Institutional User RBAC
            </div>
          </div>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-2xl border border-white/10 z-10">
          <button
            onClick={() => setActiveTab("upload")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "upload"
                ? "bg-purple-500/20 border border-purple-400/50 text-purple-200 shadow-md shadow-purple-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Upload size={14} />
            <span>Upload 3D Model</span>
          </button>

          <button
            onClick={() => setActiveTab("parts-steps")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "parts-steps"
                ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Layers size={14} />
            <span>Edit Parts &amp; Steps</span>
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "users"
                ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 shadow-md shadow-emerald-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Users size={14} />
            <span>Manage Users</span>
          </button>
        </div>
      </div>

      {/* Save Success Alert */}
      {saveSuccessMsg && (
        <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 text-cyan-200 text-xs flex items-center gap-3 shadow-lg shadow-cyan-500/10 animate-in fade-in duration-200">
          <CheckCircle2 size={18} className="text-cyan-400 flex-shrink-0" />
          <div>{saveSuccessMsg}</div>
        </div>
      )}

      {/* ── TAB 1: Upload New 3D Model ── */}
      {activeTab === "upload" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Upload size={16} className="text-purple-400" />
                <span>Ingest New 3D Mechanical Assembly</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Upload binary glTF (.glb) files with embedded Draco compression or standard PBR textures.
              </p>
            </div>

            {uploadSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-3">
                <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
                <div>
                  <strong>Model Registered:</strong> Machine assembly ingested into the catalog. Initial hierarchy and DAG steps have been synthesized.
                </div>
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300">Assembly Name *</label>
                  <input
                    type="text"
                    required
                    value={modelName}
                    onChange={(e) => setModelName(e.target.value)}
                    placeholder="e.g. Variable-Pitch Turboprop Propeller"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300">Curriculum Category</label>
                  <select
                    value={modelCategory}
                    onChange={(e) => setModelCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#121524] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-400 font-mono"
                  >
                    <option value="Aerospace Kinematics">Aerospace Kinematics</option>
                    <option value="Propulsion & Hot Sections">Propulsion &amp; Hot Sections</option>
                    <option value="Reciprocating Machines">Reciprocating Machines</option>
                    <option value="Geared Drivetrains">Geared Drivetrains</option>
                    <option value="Robotics & Actuators">Robotics &amp; Actuators</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300">Pedagogical Difficulty</label>
                  <select
                    value={modelDifficulty}
                    onChange={(e) =>
                      setModelDifficulty(e.target.value as "BEGINNER" | "INTERMEDIATE" | "ADVANCED")
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#121524] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-400 font-mono"
                  >
                    <option value="BEGINNER">BEGINNER (1-5 components)</option>
                    <option value="INTERMEDIATE">INTERMEDIATE (5-10 components)</option>
                    <option value="ADVANCED">ADVANCED (10+ components / high torque)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300">glTF File Target (.glb)</label>
                  <input
                    type="file"
                    accept=".glb,model/gltf-binary"
                    onChange={(e) => e.target.files && setUploadedFile(e.target.files[0])}
                    className="w-full text-xs text-gray-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-purple-500/20 file:text-purple-300 hover:file:bg-purple-500/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-300">Engineering Description</label>
                <textarea
                  rows={3}
                  value={modelDescription}
                  onChange={(e) => setModelDescription(e.target.value)}
                  placeholder="Summarize governing physical kinematics, primary materials, and learning goals..."
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
              >
                <Upload size={16} />
                <span>Upload &amp; Register Assembly in System</span>
              </button>
            </form>
          </div>

          {/* Model Upload Guidelines Card */}
          <div className="p-6 rounded-3xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCheck size={16} className="text-emerald-400" />
              <span>Asset Pipeline Guidelines</span>
            </h3>
            <ul className="space-y-3 text-xs text-gray-300 leading-relaxed font-mono">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>
                  <strong>glTF 2.0 Binary:</strong> Exports must contain single-mesh nodes matching Blender object hierarchy.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>
                  <strong>Origins:</strong> Each part must have pivot point centered on mechanical rotation axis.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>
                  <strong>Size Limit:</strong> Maximum 50 MB per assembly; Draco compression recommended for high polygon counts.
                </span>
              </li>
            </ul>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <div className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Automatic Processing</div>
              <div className="text-xs text-gray-400">
                Server validates glTF magic header (<code>0x46546C67</code>) and generates initial collision bounding boxes.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: Edit Parts & Assembly Steps ── */}
      {activeTab === "parts-steps" && (
        <div className="space-y-6">
          {/* Machine Selector Bar */}
          <div className="p-4 rounded-2xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Cpu size={16} className="text-cyan-400" />
              <span className="text-xs font-mono font-bold text-white">Target Mechanism:</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(editableParts).map((mId) => {
                  const isSelected = selectedAdminMachineId === mId;
                  return (
                    <button
                      key={mId}
                      onClick={() => setSelectedAdminMachine(mId)}
                      className={`px-3 py-1 rounded-lg text-xs font-mono transition-all border ${
                        isSelected
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-sm"
                          : "bg-white/[0.02] border-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {mId.split("-")[0].toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-tab pills */}
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setEditorSubTab("parts")}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                  editorSubTab === "parts"
                    ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Components ({currentParts.length})
              </button>
              <button
                onClick={() => setEditorSubTab("steps")}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                  editorSubTab === "steps"
                    ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Assembly Steps ({currentSteps.length})
              </button>
            </div>
          </div>

          {/* Sub-tab: Parts Editor */}
          {editorSubTab === "parts" && (
            <div className="p-6 rounded-3xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-bold text-sm text-white">Part Catalog &amp; Physical Specifications</h3>
                  <div className="text-xs text-gray-400">
                    Edit materials, mass specs, and mechanical functions for each 3D mesh.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentParts.map((part) => (
                  <div
                    key={part.id}
                    className="p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-500/40 transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-white truncate">{part.displayName}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-cyan-300">
                          {part.kinematicType}
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-gray-500">Node: {part.meshName}</div>
                      <div className="text-xs text-gray-300">
                        <span className="text-gray-500">Material: </span>
                        {part.material}
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">{part.function}</p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400">{part.massKg} kg</span>
                      <button
                        onClick={() => setEditingPart(part)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 transition-colors"
                      >
                        <Edit2 size={12} />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-tab: Steps Editor */}
          {editorSubTab === "steps" && (
            <div className="p-6 rounded-3xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-bold text-sm text-white">DAG Assembly &amp; Disassembly Steps</h3>
                  <div className="text-xs text-gray-400">
                    Define operational steps, tolerances, hints, and required safety warnings.
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {currentSteps.map((step) => (
                  <div
                    key={step.order}
                    className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center justify-center font-mono font-bold text-xs flex-shrink-0">
                        {step.order}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-white">Target: {step.meshName}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-gray-300">
                            {step.action}
                          </span>
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">{step.hint}</div>
                        <div className="text-[10px] text-red-300 font-mono mt-1">
                          Safety: {step.safetyWarning}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <div className="text-right text-[10px] font-mono text-gray-400 hidden md:block">
                        <div>Tool: {step.toolRequired}</div>
                        <div>Tol: ±{step.tolerance}m</div>
                      </div>
                      <button
                        onClick={() => setEditingStep(step)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 transition-colors"
                      >
                        <Edit2 size={12} />
                        <span>Edit Step</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── TAB 3: User Management ── */}
      {activeTab === "users" && (
        <div className="p-6 rounded-3xl bg-[#0e111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Users size={16} className="text-emerald-400" />
                <span>Institutional User &amp; Role Management ({filteredUsers.length})</span>
              </h2>
              <p className="text-xs text-gray-400">
                Grant STUDENT, INSTRUCTOR, or ADMIN privileges across the MorphDrive platform.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  placeholder="Filter users..."
                  className="pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-mono w-48 sm:w-60"
                />
              </div>

              {/* Add User Trigger */}
              <button
                onClick={() => setShowAddUserModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/30 transition-all shadow-sm"
              >
                <Plus size={14} />
                <span>Add User</span>
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Role Access</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Registered</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-sans font-bold text-white text-xs">{user.name}</div>
                      <div className="text-[10px] text-gray-500">{user.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {/* Role Selector Dropdown */}
                      <select
                        value={user.role}
                        onChange={(e) => updateUserRole(user.id, e.target.value as DashboardRole)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono border focus:outline-none ${
                          user.role === "ADMIN"
                            ? "bg-purple-950/40 border-purple-500/40 text-purple-300"
                            : user.role === "INSTRUCTOR"
                            ? "bg-indigo-950/40 border-indigo-500/40 text-indigo-300"
                            : "bg-cyan-950/40 border-cyan-500/40 text-cyan-300"
                        }`}
                      >
                        <option value="STUDENT">STUDENT</option>
                        <option value="INSTRUCTOR">INSTRUCTOR</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleUserStatus(user.id)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                          user.status === "ACTIVE"
                            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                            : "bg-gray-800 border-gray-700 text-gray-400"
                        }`}
                      >
                        {user.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-gray-400">{user.registeredAt}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => toggleUserStatus(user.id)}
                        className="text-gray-400 hover:text-white transition-colors text-xs font-sans"
                      >
                        {user.status === "ACTIVE" ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Modal: Edit Part ── */}
      {editingPart && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#121524] border border-cyan-500/40 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-sm">Edit Component Specifications</h3>
              <button onClick={() => setEditingPart(null)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-gray-400">Display Name</label>
                <input
                  type="text"
                  value={editingPart.displayName}
                  onChange={(e) => setEditingPart({ ...editingPart, displayName: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Material Specification</label>
                <input
                  type="text"
                  value={editingPart.material}
                  onChange={(e) => setEditingPart({ ...editingPart, material: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Mass (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={editingPart.massKg}
                  onChange={(e) => setEditingPart({ ...editingPart, massKg: parseFloat(e.target.value) || 0 })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Mechanical Function</label>
                <textarea
                  rows={2}
                  value={editingPart.function}
                  onChange={(e) => setEditingPart({ ...editingPart, function: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
              <button
                onClick={() => setEditingPart(null)}
                className="px-4 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePart}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500 text-black hover:bg-cyan-400"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Edit Step ── */}
      {editingStep && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#121524] border border-cyan-500/40 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-sm">Edit Assembly Step {editingStep.order}</h3>
              <button onClick={() => setEditingStep(null)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-gray-400">Step Hint</label>
                <input
                  type="text"
                  value={editingStep.hint}
                  onChange={(e) => setEditingStep({ ...editingStep, hint: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Safety Warning</label>
                <input
                  type="text"
                  value={editingStep.safetyWarning}
                  onChange={(e) => setEditingStep({ ...editingStep, safetyWarning: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Tool Required</label>
                <input
                  type="text"
                  value={editingStep.toolRequired}
                  onChange={(e) => setEditingStep({ ...editingStep, toolRequired: e.target.value })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Positional Tolerance (meters)</label>
                <input
                  type="number"
                  step="0.01"
                  value={editingStep.tolerance}
                  onChange={(e) => setEditingStep({ ...editingStep, tolerance: parseFloat(e.target.value) || 0.05 })}
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
              <button
                onClick={() => setEditingStep(null)}
                className="px-4 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStep}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500 text-black hover:bg-cyan-400"
              >
                Save Step
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Add User ── */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#121524] border border-emerald-500/40 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-sm">Add New Institutional User</h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-gray-400">Full Name *</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Email Address *</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="e.g. j.doe@university.edu"
                  className="w-full mt-1 p-2 rounded-lg bg-black/40 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-gray-400">Initial Role</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as DashboardRole)}
                  className="w-full mt-1 p-2 rounded-lg bg-[#0e1220] border border-white/10 text-white"
                >
                  <option value="STUDENT">STUDENT</option>
                  <option value="INSTRUCTOR">INSTRUCTOR</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-black hover:bg-emerald-400"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
