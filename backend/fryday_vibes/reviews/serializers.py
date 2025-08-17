from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    menu_item = serializers.StringRelatedField(read_only=True)
    menu_item_id = serializers.PrimaryKeyRelatedField(queryset=Review._meta.get_field('menu_item').related_model.objects.all(), source='menu_item', write_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'menu_item', 'menu_item_id', 'rating', 'comment', 'created_at']
