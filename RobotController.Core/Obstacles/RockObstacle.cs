public class RockObstacle : IObstacle
{
    public bool CanEnter() => false;

    public Position OnEnter(Position current, ref Direction direction)
    {
        return current;
    }
}