public sealed class HoleObstacle : IObstacle
{
    private readonly List<Position> _exits;
    private readonly Random _random = new();
    private Position position;

    public HoleObstacle(List<Position> exits)
    {
        _exits = exits ?? throw new ArgumentNullException(nameof(exits));
        if (_exits.Count == 0)
            throw new ArgumentException("Exit list cannot be empty");
    }

    public HoleObstacle(Position position)
    {
        this.position = position;
    }

    public bool CanEnter() => true;

    public Position OnEnter(Position current, ref Direction direction)
    {
        int index = _random.Next(_exits.Count);
        return _exits[index];
    }
}
