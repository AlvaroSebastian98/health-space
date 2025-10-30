export function load({ params }: { params: { id: string } }) {
  return {
    patientId: params.id
  };
}
