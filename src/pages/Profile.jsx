import { useEffect, useState } from 'react';
import api from '../api';

const Profile = () => {
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ bio: '', github: '', linkedin: '', skills: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await api.get('/users/profile');
        setData(data.data);
        setForm({
          bio: data.data.bio || '',
          github: data.data.github || '',
          linkedin: data.data.linkedin || '',
          skills: data.data.skills || ''
        });
      } catch (err) {
        console.error(err);
      }
    };
    loadProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data: response } = await api.put('/users/profile', form);
      setMessage('Profile updated successfully');
      setData(response.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="page-card">
      <h2>Profile</h2>
      {data ? (
        <form onSubmit={handleSubmit}>
          <label>Bio</label>
          <textarea value={form.bio} onChange={handleChange('bio')} rows="3" />
          <label>GitHub</label>
          <input value={form.github} onChange={handleChange('github')} />
          <label>LinkedIn</label>
          <input value={form.linkedin} onChange={handleChange('linkedin')} />
          <label>Skills</label>
          <input value={form.skills} onChange={handleChange('skills')} />
          <button type="submit">Save Profile</button>
        </form>
      ) : (
        <p>Loading profile...</p>
      )}
      {message && <div className="info">{message}</div>}
    </div>
  );
};

export default Profile;
