public class SpinnerObstacle : IObstacle
{
    private readonly int _rotation;

    public SpinnerObstacle(int rotation)
    {
        _rotation = rotation;
    }

    public bool CanEnter() => true;

    public Position OnEnter(Position current, ref Direction direction)
    {
        int turns = (_rotation / 90) % 4;
        direction = (Direction)(((int)direction + turns + 4) % 4);
        return current;
    }
}