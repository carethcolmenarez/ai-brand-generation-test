const NANOBANANA_BASE_URL = "https://api.nanobananaapi.ai";

export type AspectRatio =
  | "1:1"
  | "2:3"
  | "3:2"
  | "3:4"
  | "4:3"
  | "4:5"
  | "5:4"
  | "9:16"
  | "16:9"
  | "21:9"
  | "auto";

export type Resolution = "1K" | "2K" | "4K";

export interface GenerateImageParams {
  prompt: string;
  aspectRatio?: AspectRatio;
  resolution?: Resolution;
  imageUrls?: string[];
  callBackUrl?: string;
}

export interface GenerateImageResponse {
  code: number;
  message: string;
  data?: {
    taskId: string;
  };
}

export interface TaskStatusResponse {
  code: number;
  msg: string;
  data?: {
    taskId: string;
    successFlag: number; // 0=generating, 1=success, 2=create failed, 3=generate failed
    errorCode?: number;
    errorMessage?: string;
    response?: {
      originImageUrl?: string;
      resultImageUrl?: string;
    };
  };
}

export async function generateImage(
  params: GenerateImageParams,
  apiKey: string
): Promise<GenerateImageResponse> {
  const response = await fetch(`${NANOBANANA_BASE_URL}/api/v1/nanobanana/generate-pro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt: params.prompt,
      aspectRatio: params.aspectRatio ?? "1:1",
      resolution: params.resolution ?? "2K",
      imageUrls: params.imageUrls ?? [],
      ...(params.callBackUrl && { callBackUrl: params.callBackUrl }),
    }),
  });

  return response.json();
}

export async function getTaskStatus(
  taskId: string,
  apiKey: string
): Promise<TaskStatusResponse> {
  const response = await fetch(
    `${NANOBANANA_BASE_URL}/api/v1/nanobanana/record-info?taskId=${encodeURIComponent(taskId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    }
  );

  return response.json();
}

export async function pollForResult(
  taskId: string,
  apiKey: string,
  options?: { intervalMs?: number; maxAttempts?: number }
): Promise<{ success: boolean; resultImageUrl?: string; error?: string }> {
  const intervalMs = options?.intervalMs ?? 5000;
  const maxAttempts = options?.maxAttempts ?? 60; // 5 min max

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const result = await getTaskStatus(taskId, apiKey);

    if (result.code !== 200 || !result.data) {
      return { success: false, error: result.msg ?? "Unknown error" };
    }

    const { successFlag, response, errorMessage } = result.data;

    if (successFlag === 1) {
      const url = response?.resultImageUrl ?? response?.originImageUrl;
      return { success: true, resultImageUrl: url };
    }

    if (successFlag === 2 || successFlag === 3) {
      return { success: false, error: errorMessage ?? "Generation failed" };
    }

    await new Promise((r) => setTimeout(r, intervalMs));
  }

  return { success: false, error: "Timeout waiting for image generation" };
}
