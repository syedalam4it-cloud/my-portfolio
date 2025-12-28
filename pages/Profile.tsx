import React, { useRef, useContext, useState } from "react";
import {
  User,
  Mail,
  Briefcase,
  FileText,
  Download,
  Upload,
  Trash2,
  X,
  Save,
} from "lucide-react";
import { AppContext } from "../App";
import { DocumentFile } from "../types";

/* ================= PROFILE COMPONENT ================= */

const Profile: React.FC = () => {
  const { documents, addDocument, removeDocument } = useContext(AppContext);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  /* PROFILE STATE */
  const [profile, setProfile] = useState({
    name: "Syed Akhlaque Alam",
    role: "Lead Software Engineer & Website Apps Developer",
    email: "admin@akhlaqueviews.com",
    bio: `Experienced creative professional with a demonstrated history of
    working in the Software Engineering & Website Apps Development industry.`,
    image: "akhlaque.jpeg",
  });

  const [isEditOpen, setIsEditOpen] = useState(false);

  /* PDF UPLOAD */
  const handlePdfUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setIsUploading(true);
      setTimeout(() => {
        const newDoc: DocumentFile = {
          id: Date.now().toString(),
          name: file.name,
          url: URL.createObjectURL(file),
          size: (file.size / 1024).toFixed(2) + " KB",
          uploadDate: new Date().toLocaleDateString(),
        };
        addDocument(newDoc);
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }, 800);
    } else if (file) {
      alert("Please upload PDF files only.");
    }
  };

  return (
    <>
      <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* ================= PROFILE CARD ================= */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="h-32 bg-primary"></div>

            <div className="px-6 pb-6">
              <div className="relative flex justify-between items-end -mt-12 mb-6">
                <div className="relative rounded-full border-4 border-white bg-white p-1">
                  <div className="h-24 w-24 rounded-full bg-gray-200 overflow-hidden">
                    <img
                      src={profile.image}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setIsEditOpen(true)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200"
                >
                  Edit Profile
                </button>
              </div>

              <h1 className="text-2xl font-bold text-gray-900">
                {profile.name}
              </h1>

              <p className="text-sm text-gray-500 flex items-center mt-1">
                <Briefcase className="h-4 w-4 mr-1" /> {profile.role}
              </p>

              <p className="text-sm text-gray-500 flex items-center mt-1">
                <Mail className="h-4 w-4 mr-1" /> {profile.email}
              </p>

              <div className="mt-6 border-t border-gray-200 pt-4">
                <h3 className="text-lg font-medium text-gray-900">Bio</h3>
                <p className="mt-2 text-gray-600 text-sm">{profile.bio}</p>
              </div>
            </div>
          </div>

          {/* ================= DOCUMENTS ================= */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-accent" /> My Documents
                (PDF)
              </h3>

              <input
                type="file"
                ref={fileInputRef}
                accept="application/pdf"
                onChange={handlePdfUpload}
                className="hidden"
                id="pdf-upload"
              />
              <label
                htmlFor="pdf-upload"
                className={`cursor-pointer inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium text-white bg-accent hover:bg-blue-600 ${
                  isUploading ? "opacity-70" : ""
                }`}
              >
                <Upload className="h-4 w-4 mr-1" />
                {isUploading ? "Uploading..." : "Upload PDF"}
              </label>
            </div>

            <div className="px-6 py-4">
              {documents.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {documents.map((doc) => (
                    <li key={doc.id} className="py-4 flex justify-between">
                      <div className="flex items-center">
                        <FileText className="h-8 w-8 text-red-500 mr-3" />
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-gray-500">
                            {doc.size} • Uploaded {doc.uploadDate}
                          </p>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <a href={doc.url} download className="p-2">
                          <Download />
                        </a>
                        <button
                          onClick={() => removeDocument(doc.id)}
                          className="p-2 text-red-500"
                        >
                          <Trash2 />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-center text-gray-500 py-6">
                  No documents uploaded yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= EDIT PROFILE MODAL ================= */}
      {isEditOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditOpen(false)}
          onSave={setProfile}
        />
      )}
    </>
  );
};

/* ================= MODAL ================= */

const EditProfileModal = ({ profile, onClose, onSave }: any) => {
  const [form, setForm] = useState(profile);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Edit Profile</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="space-y-4">
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />

          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            className="w-full border rounded px-3 py-2"
            rows={4}
            placeholder="Bio"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded">
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(form);
              onClose();
            }}
            className="px-4 py-2 bg-primary text-white rounded flex items-center gap-2"
          >
            <Save size={16} /> Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
