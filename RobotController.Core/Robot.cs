using System.Collections.Generic;

public class Robot
{
    public Position Position { get; private set; }
    public Direction Direction { get; private set; }
    public List<Position> Path { get; } = new();

    private readonly Grid _grid;

    public Robot(Position start, Direction direction, Grid grid)
    {
        Position = start;
        Direction = direction;
        _grid = grid;
        Path.Add(start);
    }

    
    /// <param name="commands"></param>
    public void Execute(string commands)
    {
        foreach (char cmd in commands)
        {
            switch (cmd)
            {
                case 'L': TurnLeft(); break;
                case 'R': TurnRight(); break;
                case 'F': MoveForward(); break;
            }
        }
    }

    private void TurnLeft()
    {
        Direction = (Direction)(((int)Direction + 3) % 4);
    }

    private void TurnRight()
    {
        Direction = (Direction)(((int)Direction + 1) % 4);
    }

    private void MoveForward()
    {
        Position next = Direction switch
        {
            Direction.North => Position with { Y = Position.Y + 1 },
            Direction.South => Position with { Y = Position.Y - 1 },
            Direction.East => Position with { X = Position.X + 1 },
            Direction.West => Position with { X = Position.X - 1 },
            _ => Position
        };

        
        if (!_grid.IsInside(next)) return;

        var obstacle = _grid.GetObstacle(next);

        
        if (obstacle != null)
        {
            if (!obstacle.CanEnter()) return;

            
            var dir = Direction;
            Position = obstacle.OnEnter(next, ref dir);
            Direction = dir;
        }
        else
        {
            Position = next;
        }

        Path.Add(Position);
    }
}
