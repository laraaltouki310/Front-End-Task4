import React, { useState } from 'react';
import { X, UserPlus, FileSpreadsheet } from 'lucide-react';

export default function AddMemberModal({ isOpen, onClose, onAddMember, fileMembers }) {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    roleColor: 'blue',
    department: 'Engineering',
    location: 'Damascus',
    email: '',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    onAddMember({ ...formData, id: Date.now() });
    setFormData({ ...formData, name: '', role: '', email: '' });
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">
            <UserPlus size={18} color="#2563eb" />
            Add Team Member
          </h2>
          <button type="button" onClick={onClose} className="close-btn">
            <X size={20} />
          </button>
        </div>

        {fileMembers.length > 0 && (
          <div className="import-box">
            <p className="import-title">
              <FileSpreadsheet size={15} />
              Import directly from membersData.jsx:
            </p>
            {fileMembers.map((member) => (
              <div key={member.id} className="import-item">
                <div>
                  <strong>{member.name}</strong> • <span>{member.role}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddMember(member, true);
                    onClose();
                  }}
                  className="btn-import"
                >
                  + Import
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Kareem Nassar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="form-control"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Role</label>
              <input
                type="text"
                required
                placeholder="e.g. QA Engineer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="form-control"
              >
                <option value="Engineering">Engineering</option>
                <option value="Product Design">Product Design</option>
                <option value="Product">Product</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                required
                placeholder="name@team.io"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="form-control"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}