import React from 'react';

const blogs = [
  {
    date: 'Apr 18, 2024',
    title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund',
    summary: 'We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold.',
    link: '#'
  },
  {
    date: 'Apr 05, 2024',
    title: 'Craftsman Automation: Poised for Growth Amid Temporary Headwinds',
    summary: 'Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation.',
    link: '#'
  },
  {
    date: 'Apr 03, 2024',
    title: 'The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review',
    summary: 'FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty’s 29%. It’s been a bit of a rollercoaster, especially these last few months, but that’s part of the equity investing.',
    link: '#'
  },
  {
    date: 'Mar 27, 2024',
    title: 'A Small CAD for India, Yet Again',
    summary: 'India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why net of current account import...',
    link: '#'
  },
  {
    date: 'Mar 25, 2024',
    title: 'Poonawalla Fincorp: One right step at a time',
    summary: 'There are some winning patterns that keep repeating. One such pattern is when a big company, fixes old problems, and brings in new leaders for the company.',
    link: '#'
  },
  {
    date: 'Mar 18, 2024',
    title: 'CM Focused: Reducing our allocation to smallcaps & increasing cash',
    summary: 'In the last few days, we have seen increased volatility in the mid and small-cap segment.',
    link: '#'
  }
];

export default function Home() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Home</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        {blogs.map((blog, idx) => (
          <div key={idx} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', width: '300px', background: '#fff' }}>
            <div style={{ color: '#888', fontSize: '0.9rem' }}>{blog.date}</div>
            <h2 style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>{blog.title}</h2>
            <p style={{ color: '#444' }}>{blog.summary}</p>
            <a href={blog.link} style={{ color: '#2e7d32', textDecoration: 'underline', fontWeight: 'bold' }}>Read full post</a>
          </div>
        ))}
      </div>
    </div>
  );
}
