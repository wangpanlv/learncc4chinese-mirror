#!/usr/bin/env python3
"""Simple test to check coverage"""

def test_addition():
    """Test basic addition"""
    assert 1 + 1 == 2

def test_subtraction():
    """Test basic subtraction"""
    assert 3 - 1 == 2

def test_import():
    """Test if we can import modules"""
    try:
        import s01_agent_loop
        assert True
    except ImportError:
        assert False, "Failed to import s01_agent_loop"
