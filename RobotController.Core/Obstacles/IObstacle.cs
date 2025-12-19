public interface IObstacle
{
    bool CanEnter();
    Position OnEnter(Position current, ref Direction direction);
}