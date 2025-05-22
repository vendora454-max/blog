// GitHub API service for fetching user and organization data
const GITHUB_API_BASE = 'https://api.github.com';

export class GitHubService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Generic fetch with caching
  async fetchWithCache(url, cacheKey) {
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      this.cache.set(cacheKey, {
        data,
        timestamp: Date.now()
      });
      
      return data;
    } catch (error) {
      console.error(`Error fetching ${cacheKey}:`, error);
      throw error;
    }
  }

  // Fetch user profile data
  async getUserProfile(username) {
    const url = `${GITHUB_API_BASE}/users/${username}`;
    return this.fetchWithCache(url, `user-${username}`);
  }

  // Fetch user repositories
  async getUserRepos(username, options = {}) {
    const { sort = 'updated', per_page = 10, type = 'owner' } = options;
    const url = `${GITHUB_API_BASE}/users/${username}/repos?sort=${sort}&per_page=${per_page}&type=${type}`;
    return this.fetchWithCache(url, `repos-${username}-${sort}-${per_page}-${type}`);
  }

  // Fetch organization data
  async getOrganization(orgName) {
    const url = `${GITHUB_API_BASE}/orgs/${orgName}`;
    return this.fetchWithCache(url, `org-${orgName}`);
  }

  // Fetch organization repositories
  async getOrgRepos(orgName, options = {}) {
    const { sort = 'updated', per_page = 10 } = options;
    const url = `${GITHUB_API_BASE}/orgs/${orgName}/repos?sort=${sort}&per_page=${per_page}`;
    return this.fetchWithCache(url, `org-repos-${orgName}-${sort}-${per_page}`);
  }

  // Fetch user's organizations
  async getUserOrganizations(username) {
    const url = `${GITHUB_API_BASE}/users/${username}/orgs`;
    return this.fetchWithCache(url, `user-orgs-${username}`);
  }

  // Fetch user events (activity)
  async getUserEvents(username, options = {}) {
    const { per_page = 10 } = options;
    const url = `${GITHUB_API_BASE}/users/${username}/events/public?per_page=${per_page}`;
    return this.fetchWithCache(url, `events-${username}-${per_page}`);
  }

  // Get comprehensive user data
  async getComprehensiveUserData(username) {
    try {
      const [profile, repos, organizations, events] = await Promise.allSettled([
        this.getUserProfile(username),
        this.getUserRepos(username, { per_page: 6 }),
        this.getUserOrganizations(username),
        this.getUserEvents(username, { per_page: 5 })
      ]);

      return {
        profile: profile.status === 'fulfilled' ? profile.value : null,
        repos: repos.status === 'fulfilled' ? repos.value : [],
        organizations: organizations.status === 'fulfilled' ? organizations.value : [],
        events: events.status === 'fulfilled' ? events.value : [],
        errors: {
          profile: profile.status === 'rejected' ? profile.reason : null,
          repos: repos.status === 'rejected' ? repos.reason : null,
          organizations: organizations.status === 'rejected' ? organizations.reason : null,
          events: events.status === 'rejected' ? events.reason : null,
        }
      };
    } catch (error) {
      console.error('Error fetching comprehensive user data:', error);
      throw error;
    }
  }

  // Get organization data with repos
  async getComprehensiveOrgData(orgName) {
    try {
      const [organization, repos] = await Promise.allSettled([
        this.getOrganization(orgName),
        this.getOrgRepos(orgName, { per_page: 6 })
      ]);

      return {
        organization: organization.status === 'fulfilled' ? organization.value : null,
        repos: repos.status === 'fulfilled' ? repos.value : [],
        errors: {
          organization: organization.status === 'rejected' ? organization.reason : null,
          repos: repos.status === 'rejected' ? repos.reason : null,
        }
      };
    } catch (error) {
      console.error('Error fetching comprehensive org data:', error);
      throw error;
    }
  }

  // Parse repository languages and topics
  parseRepoData(repos) {
    const languages = new Set();
    const topics = new Set();
    let totalStars = 0;
    let totalForks = 0;

    repos.forEach(repo => {
      if (repo.language) languages.add(repo.language);
      if (repo.topics) repo.topics.forEach(topic => topics.add(topic));
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
    });

    return {
      languages: Array.from(languages),
      topics: Array.from(topics),
      totalStars,
      totalForks,
      totalRepos: repos.length
    };
  }

  // Format date for timeline
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // Generate timeline events from GitHub data
  generateTimelineEvents(userData, orgData) {
    const events = [];

    // Add organization founding event
    if (orgData.organization) {
      events.push({
        id: 'org-founded',
        date: this.formatDate(orgData.organization.created_at),
        title: `${orgData.organization.name || orgData.organization.login} Organization`,
        description: orgData.organization.description || 'Founded and leading this organization for collaborative development.',
        type: 'organization',
        icon: '🏢',
        link: orgData.organization.html_url,
        color: 'accent',
        data: orgData.organization
      });
    }

    // Add recent repository events
    if (userData.repos && userData.repos.length > 0) {
      userData.repos.slice(0, 3).forEach((repo, index) => {
        events.push({
          id: `repo-${repo.id}`,
          date: this.formatDate(repo.updated_at),
          title: repo.name,
          description: repo.description || 'Active development and contributions to this repository.',
          type: 'project',
          icon: repo.private ? '🔒' : '📂',
          link: repo.html_url,
          color: index % 2 === 0 ? 'secondary' : 'purple',
          data: repo
        });
      });
    }

    // Add account creation event
    if (userData.profile) {
      events.push({
        id: 'account-created',
        date: this.formatDate(userData.profile.created_at),
        title: 'GitHub Journey Began',
        description: 'Started the coding journey and began contributing to the open source community.',
        type: 'milestone',
        icon: '🚀',
        link: userData.profile.html_url,
        color: 'green',
        data: userData.profile
      });
    }

    // Sort events by date (newest first)
    return events.sort((a, b) => new Date(b.data?.updated_at || b.data?.created_at) - new Date(a.data?.updated_at || a.data?.created_at));
  }
}

// Create singleton instance
export const githubService = new GitHubService();
