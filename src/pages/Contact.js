import React from 'react';

const Contact = () => {
  const formEmbedCode = `
    <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSfC3zNbPAovTIT2wz4fmD8CkysAZGgRKyfGEhIEFxcfbCd9tg/viewform?usp=dialog" width="640" height="505" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
  `;
  return (
    <div>
      <h2>Contact Us</h2>
      <p>Get in touch with us.</p>
      <div dangerouslySetInnerHTML={{ __html: formEmbedCode }} />
    </div>
  
  );
};

export default Contact;