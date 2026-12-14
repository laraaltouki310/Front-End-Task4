import React from 'react';
import { Mail, User, MessageSquare, MoreHorizontal } from 'lucide-react';

const badgeClassMap = {
  blue: 'role-blue',
  cyan: 'role-cyan',
  indigo: 'role-indigo',
  purple: 'role-purple',
};

export default function MemberCard({
  name,
  role,
  roleColor = 'blue',
  department,
  location,
  email,
  status,
  avatar,
  onViewProfile,
  onSendMessage,
}) {
  return (
    <div className="member-card">
      <div className="avatar-wrapper">
        <div className="avatar-circle">
          <img src={avatar} alt={name} />
        </div>
      </div>

      <div>
        <h3 className="member-name">{name}</h3>
        <span className={`role-badge ${badgeClassMap[roleColor] || 'role-blue'}`}>
          {role}
        </span>

        <p className="dept-location">
          {department} • {location}
        </p>

        <div className="contact-status-row">
          <div className="email-box">
            <Mail size={14} />
            <span>{email}</span>
          </div>

          <div className="status-active">
            <span className="status-dot" />
            <span>{status}</span>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <button type="button" onClick={onViewProfile} className="btn-secondary">
          <User size={12} />
          <span>View Profile</span>
        </button>

        <button type="button" onClick={onSendMessage} className="btn-secondary">
          <MessageSquare size={12} />
          <span>Send Message</span>
        </button>

        <button type="button" title="More options" className="btn-more">
          <MoreHorizontal size={14} />
        </button>
      </div>
    </div>
  );
}