export function mock(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ms);
    }, ms);
  });
}

export function getData() {
  return Promise.all([mock(100), mock(200), mock(300)]);
}

export async function catchException() {
  try {
    await Promise.reject(new Error('my error'));
  } catch (err) {
    return err.message;
  }
}