const { SharpApiSeoTagsService } = require('../src');
const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/seo/generate_tags/job/status/abc';

describe('SharpApiSeoTagsService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiSeoTagsService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  });

  test('posts the content to /seo/generate_tags and returns the status URL', async () => {
    const result = await service.generateSeoTags('Article about AI trends');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/seo/generate_tags', { content: 'Article about AI trends' });
    expect(result).toBe(statusUrl);
  });

  test('sends the optional language and voice tone', async () => {
    await service.generateSeoTags('Article about AI trends', 'German', 'professional');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/seo/generate_tags', {
      content: 'Article about AI trends',
      language: 'German',
      voice_tone: 'professional',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-seo-tags/${version}`);
  });
});
