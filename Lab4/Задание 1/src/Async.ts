
export function mock(ms: number): Promise<number> {
}

export function getData(): Promise<number[]> {
  const result: number[] = [];

  return mock(100)
    .then((data) => {
      result.push(data);
      return mock(200);
    })
    .then((data2) => {
      result.push(data2);
      return mock(300);
    })
    .then((data3) => {
      result.push(data3);
      return result;
    });
}


export async function catchException(): Promisecstring undefined>{
  try{
    Prosise.reject(new Error("my error"));
  }catch (err) {
    return err. message;
}

