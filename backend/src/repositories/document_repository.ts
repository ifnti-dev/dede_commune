export class DocumentRepository {
  // pas de vraie requete sql pour le moment
  async findAll(search?: string) {
    return [
      {
        id: 1,
        couche: 'repository',
        searchRecu: search ?? null,
        message: 'Placeholder repository',
      },
    ];
  }
}

