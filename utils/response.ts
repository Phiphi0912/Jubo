type SuccessData = { success?: boolean; [key: string]: any } | null;

export const success = (data: SuccessData = null) => {
  if (data?.success === true) {
    return { ...data, code: 200 };
  }

  return {
    code: 200,
    success: true,
    error: null,
    data,
  };
};
