import { CfAdminAuthEnv, handleCfAdminAuthRequest } from '../../../../shared/cfAdminAuth';

interface CfPagesContext {
  request: Request;
  env: CfAdminAuthEnv;
  params: {
    route?: string | string[];
  };
}

function getAction(context: CfPagesContext): string | undefined {
  const raw = context.params.route;
  if (Array.isArray(raw)) return raw[0];
  if (typeof raw === 'string' && raw.length > 0) return raw.split('/')[0];
  return undefined;
}

export async function onRequestGet(context: CfPagesContext): Promise<Response> {
  return handleCfAdminAuthRequest(context.request, context.env, getAction(context));
}

export async function onRequestPost(context: CfPagesContext): Promise<Response> {
  return handleCfAdminAuthRequest(context.request, context.env, getAction(context));
}
