using System.Collections.Generic;

public class Grid
{
    public int Width { get; }
    public int Height { get; }

    private readonly Dictionary<Position, IObstacle> _obstacles = new();

    public Grid(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public void AddObstacle(Position position, IObstacle obstacle)
    {
        _obstacles[position] = obstacle;
    }

    public bool IsInside(Position pos)
    {
        return pos.X >= 0 && pos.X < Width &&
               pos.Y >= 0 && pos.Y < Height;
    }

    public IObstacle GetObstacle(Position pos)
    {
        return _obstacles.ContainsKey(pos) ? _obstacles[pos] : null;
    }
}