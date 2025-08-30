import React from 'react';
import styled from 'styled-components';
import { blogPosts } from '../data/portfolioData';

const HomeContainer = styled.div`
  padding: 40px;
  max-width: 1000px;
`;

const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 40px;
`;

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const InfoCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;

const CardDescription = styled.p`
  color: #6b7280;
  line-height: 1.5;
`;

const BlogSection = styled.section`
  margin-top: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 24px;
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
`;

const BlogCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const BlogTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 12px;
  line-height: 1.4;
`;

const BlogExcerpt = styled.p`
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 16px;
`;

const BlogMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #9ca3af;
`;

const ReadMoreLink = styled.a`
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

const Home: React.FC = () => {
  return (
    <HomeContainer>
      <PageTitle>Home</PageTitle>
      
      <SectionGrid>
        <InfoCard>
          <CardTitle>Get started</CardTitle>
          <CardDescription>
            Read our getting started guide to get the most out of your CapitalMind subscription.
          </CardDescription>
        </InfoCard>
        
        <InfoCard>
          <CardTitle>Community</CardTitle>
          <CardDescription>
            Join the conversation on our exclusive community on Slack for CapitalMind Premium subscribers.
          </CardDescription>
        </InfoCard>
        
        <InfoCard>
          <CardTitle>Visit website</CardTitle>
          <CardDescription>
            Keep up with our latest content on our website.
          </CardDescription>
        </InfoCard>
      </SectionGrid>

      <BlogSection>
        <SectionTitle>Latest Posts</SectionTitle>
        <BlogGrid>
          {blogPosts.map((post) => (
            <BlogCard key={post.id}>
              <BlogTitle>{post.title}</BlogTitle>
              <BlogExcerpt>{post.excerpt}</BlogExcerpt>
              <BlogMeta>
                <span>{post.date}</span>
                <ReadMoreLink href="#">Read full post</ReadMoreLink>
              </BlogMeta>
            </BlogCard>
          ))}
        </BlogGrid>
      </BlogSection>
    </HomeContainer>
  );
};

export default Home;
