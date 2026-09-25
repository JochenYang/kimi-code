import type { LlmResolver } from '@moonshot-ai/core/llm/policy/resolver';
import type { LlmRequest } from '@moonshot-ai/core/llm/request';
import {
  applyContentProjection,
  type ContentProjectionOptions,
  type ContentProjectionStats,
} from './contentProjection';

export function createContentProjectionResolver(
  optionsOf: (request: LlmRequest) => ContentProjectionOptions | undefined,
  onProjection: (stats: ContentProjectionStats) => void,
): LlmResolver {
  return {
    id: 'content-projection',
    resolve: async (request) => {
      const options = optionsOf(request);
      if (options === undefined) return request;
      const result = applyContentProjection(request.content.messages, options);
      onProjection(result.stats);
      return {
        ...request,
        content: {
          ...request.content,
          messages: result.messages,
        },
      };
    },
  };
}
