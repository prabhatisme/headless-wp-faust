import { gql, useQuery } from '@apollo/client';
import { getNextStaticProps } from '@faustwp/core';
import Head from 'next/head';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ProjectsSection from '../components/ProjectsSection';
import BlogSection from '../components/BlogSection';
import SkillsSection from '../components/SkillsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import { useEffect, useState } from 'react';

// Query for posts (blogs) and projects (CPT)
const GET_HOME_DATA = gql`
  query GetHomeData {
    posts(first: 3) {
      nodes {
        title
        excerpt
        uri
        date
        author {
          node {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
    projects(first: 10) {
      nodes {
        title
        uri
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export default function Home() {
  // Use client-side fetching as a fallback in case getStaticProps fails without a WP instance
  const { data, loading, error } = useQuery(GET_HOME_DATA);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const posts = data?.posts?.nodes || [];
  const projects = data?.projects?.nodes || [];
  
  // Static fallback only if query returns nothing and not loading
  const fallbackProjects = [
    {
      title: 'Project Alpha',
      uri: '#',
    },
    {
      title: 'Project Beta',
      uri: '#',
    },
    {
      title: 'Project Gamma',
      uri: '#',
    }
  ];

  const displayProjects = projects.length > 0 ? projects : (!loading ? fallbackProjects : []);

  if (!mounted) return null; // Prevent hydration errors with themes

  return (
    <Layout>
      <Head>
        <title>Portfolio | Built with Faust.js</title>
        <meta name="description" content="A stunning single page portfolio built with Faust.js and GSAP" />
      </Head>
      <Hero />
      <ProjectsSection projects={displayProjects} loading={loading} />
      <SkillsSection />
      <BlogSection posts={posts} loading={loading} />
      <TestimonialsSection />
      <ContactSection />
    </Layout>
  );
}

export async function getStaticProps(context: any) {
  try {
    return await getNextStaticProps(context, {
      Page: Home,
    });
  } catch (error) {
    console.error("WP connection failed. Check NEXT_PUBLIC_WORDPRESS_URL in .env.local", error);
    return {
      props: {},
      revalidate: 60,
    };
  }
}

Home.query = GET_HOME_DATA;
