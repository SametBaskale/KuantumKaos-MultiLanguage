class KuantumCokusuException(Exception):
    def __init__(self, nesne_id: str):
        self.nesne_id = nesne_id
        super().__init__(f"Kuantum cokusu meydana geldi! Nesne ID: {nesne_id}")
