/* StudentForm.js - plain React (no build step) using UMD globals React and ReactDOM */
(function () {
  const e = React.createElement;

  function StudentForm() {
    const [form, setForm] = React.useState({ name: '', age: '', class: '' });
    const [status, setStatus] = React.useState(null);

    function handleChange(evt) {
      const { name, value } = evt.target;
      setForm(prev => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(evt) {
      evt.preventDefault();
      setStatus('sending');
      try {
        const res = await fetch('/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (data && data.success) setStatus('submitted'); else setStatus('error');
      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    }

    return e('div', { style: { maxWidth: 480, margin: '24px auto', fontFamily: 'Arial, sans-serif' } },
      e('h1', null, 'Student Form'),
      e('form', { onSubmit: handleSubmit },
        e('div', { style: { marginBottom: 12 } },
          e('label', null, 'Name'),
          e('br'),
          e('input', { name: 'name', value: form.name, onChange: handleChange, required: true, style: { width: '100%', padding: 8 } })
        ),
        e('div', { style: { marginBottom: 12 } },
          e('label', null, 'Age'),
          e('br'),
          e('input', { name: 'age', type: 'number', value: form.age, onChange: handleChange, required: true, style: { width: '100%', padding: 8 } })
        ),
        e('div', { style: { marginBottom: 12 } },
          e('label', null, 'Class'),
          e('br'),
          e('input', { name: 'class', value: form.class, onChange: handleChange, required: true, style: { width: '100%', padding: 8 } })
        ),
        e('button', { type: 'submit', style: { padding: '8px 16px' } }, 'Submit')
      ),
      status === 'sending' && e('p', null, 'Sending...'),
      status === 'submitted' && e('p', { style: { color: 'green' } }, 'Submitted successfully!'),
      status === 'error' && e('p', { style: { color: 'red' } }, 'Submission failed.')
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(StudentForm));
})();
