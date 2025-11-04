import React from 'react';

function Team() {
  const teamMembers = [
    {
      id: 1,
      name: 'John Smith',
      role: 'CEO and Founder',
      bio: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
      photo: '/images/team/team-john-smith.svg'
    },
    {
      id: 2,
      name: 'Jane Doe',
      role: 'Director of Operations',
      bio: '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
      photo: '/images/team/team-jane-doe.svg'
    },
    {
      id: 3,
      name: 'Michael Brown',
      role: 'Senior SEO Specialist',
      bio: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
      photo: '/images/team/team-michael-brown.svg'
    },
    {
      id: 4,
      name: 'Emily Johnson',
      role: 'PPC Manager',
      bio: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
      photo: '/images/team/team-emily-johnson.svg'
    },
    {
      id: 5,
      name: 'Brian Williams',
      role: 'Social Media Specialist',
      bio: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
      photo: '/images/team/team-brian-williams.svg'
    },
    {
      id: 6,
      name: 'Sarah Kim',
      role: 'Content Creator',
      bio: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries',
      photo: '/images/team/team-sarah-kim.svg'
    }
  ];

  return (
    <section className="team">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Team</span></h2>
          <p className="section-description">
            Meet the skilled and experienced team behind our successful digital marketing strategies
          </p>
        </div>
        
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-member">
                <div className="member-info">
                  <div className="member-photo">
                    <img src={member.photo} alt={member.name} />
                  </div>
                  <div className="member-details">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                </div>
                <a href="#" className="social-icon">in</a>
              </div>
              <div className="team-divider"></div>
              <p className="member-bio">{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="team-cta">
          <button className="btn-primary">See all team</button>
        </div>
      </div>
    </section>
  );
}

export default Team;

