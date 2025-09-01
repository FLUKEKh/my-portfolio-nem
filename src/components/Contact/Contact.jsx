import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    if (!form.name || !form.email || !form.message) return 'กรุณากรอกข้อมูลให้ครบถ้วน';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'อีเมลไม่ถูกต้อง';
    return '';
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const err = validate();
    if (err) setError(err);
    else {
      setError('');
      setSubmitted(true);
      // สามารถเพิ่ม logic ส่งข้อมูลไป backend ได้ที่นี่
    }
  };

  return (
    <div>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="ชื่อ" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="อีเมล" value={form.email} onChange={handleChange} />
        <textarea name="message" placeholder="ข้อความ" value={form.message} onChange={handleChange} />
        <button type="submit">ส่งข้อความ</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {submitted && <p style={{ color: 'green' }}>ส่งข้อความสำเร็จ!</p>}
      <div>
        <h3>Social Media</h3>
        <a href="https://facebook.com" target="_blank">Facebook</a>
        <a href="https://instagram.com" target="_blank">Instagram</a>
        <a href="https://linkedin.com" target="_blank">LinkedIn</a>
      </div>
      <div>
        <h3>Contact Info</h3>
        <p>Email: example@email.com</p>
        <p>Phone: 012-345-6789</p>
        <p>Address: 123 Main St, Bangkok</p>
      </div>
    </div>
  );
};

export default Contact;