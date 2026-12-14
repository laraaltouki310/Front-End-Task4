import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { initialMembers, extraMembersFromFile } from './components/membersData.jsx';
import MemberCard from './components/MemberCard.jsx';
import AddMemberModal from './components/AddMemberModal.jsx';

export default function App() {
  const [members, setMembers] = useState(initialMembers);
  const [availableFileMembers, setAvailableFileMembers] = useState(extraMembersFromFile);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const departments = ['All Departments', ...new Set(members.map((m) => m.department))];

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      selectedDepartment === 'All Departments' || member.department === selectedDepartment;

    return matchesSearch && matchesDepartment;
  });

  const handleAddMember = (newMember, fromFile = false) => {
    setMembers((prev) => [...prev, newMember]);
    if (fromFile) {
      setAvailableFileMembers((prev) => prev.filter((m) => m.id !== newMember.id));
    }
  };

  return (
    <div className="page-wrapper">
      <div className="directory-container">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="sep">/</span>
          <span className="current">Team</span>
        </nav>

        <div className="header-bar">
          <div>
            <h1 className="header-title">Team Directory</h1>
            <p className="header-subtitle">
              Manage and explore your team members and roles ({members.length} active members)
            </p>
          </div>

          <div className="toolbar">
            <div className="input-box">
              <span className="input-icon">
                <Search size={15} />
              </span>
              <input
                type="text"
                placeholder="Search team members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="input-box">
              <span className="input-icon">
                <Filter size={15} />
              </span>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="filter-select"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" onClick={() => setIsModalOpen(true)} className="btn-add">
              <Plus size={16} />
              <span>Add Member</span>
            </button>
          </div>
        </div>

        {filteredMembers.length > 0 ? (
          <div className="members-grid">
            {filteredMembers.map((member) => (
              <MemberCard
                key={member.id}
                name={member.name}
                role={member.role}
                roleColor={member.roleColor}
                department={member.department}
                location={member.location}
                email={member.email}
                status={member.status}
                avatar={member.avatar}
                onViewProfile={() => alert(`Viewing profile of ${member.name}`)}
                onSendMessage={() => alert(`Sending message to ${member.email}`)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">No team members match your search.</div>
        )}
      </div>

      <AddMemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddMember={handleAddMember}
        fileMembers={availableFileMembers}
      />
    </div>
  );
}